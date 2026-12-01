package com.phlox.tvwebbrowser.adblock.engine

import com.phlox.tvwebbrowser.adblock.parser.DomainList

/**
 * The compiled scriptlets and procedural cosmetic filters (each engine has one of each): each rule once in a
 * pool, and sorted tables of 64-bit keys (hashes of domains) to rule ids:
 * - specific: the rules of a domain (and its subdomains), with the domains excluded from them;
 * - exceptions: the rules not applied on a domain (`domain#@#+js(…)`, `domain#@?#…`);
 * - high: the generic rules (no domains), applied on every page.
 * Exclusions are offsets of domain lists of the engine (-1: none). An exception matches the rule of the same
 * pool entry (a scriptlet of the same name and args, a procedural filter of the same selector).
 */
internal class RuleIndex(
    val rulePool: ByteArray,
    val ruleOffsets: IntArray,
    val specificKeys: LongArray,
    val specificRules: IntArray,
    val specificExclusions: IntArray,
    val exceptionKeys: LongArray,
    val exceptionRules: IntArray,
    val highRules: IntArray,
    val highExclusions: IntArray,
) {
    val ruleCount: Int get() = ruleOffsets.size - 1

    fun rule(id: Int): String =
        String(rulePool, ruleOffsets[id], ruleOffsets[id + 1] - ruleOffsets[id], Charsets.UTF_8)

    /** The first index of [key] in the sorted [keys]; the entries of the key follow it */
    fun firstIndex(keys: LongArray, key: Long): Int {
        var low = 0
        var high = keys.size
        while (low < high) {
            val mid = (low + high) ushr 1
            if (keys[mid] < key) low = mid + 1 else high = mid
        }
        return low
    }

    fun arrays(): List<Any> = listOf(rulePool, ruleOffsets, specificKeys, specificRules, specificExclusions,
        exceptionKeys, exceptionRules, highRules, highExclusions)

    val memoryBytes: Long
        get() = arrays().sumOf {
            when (it) {
                is ByteArray -> it.size.toLong()
                is IntArray -> it.size * 4L
                is LongArray -> it.size * 8L
                else -> 0L
            }
        }

    companion object {
        const val ARRAYS = 9

        fun of(arrays: List<Any>) = RuleIndex(
            arrays[0] as ByteArray, arrays[1] as IntArray, arrays[2] as LongArray, arrays[3] as IntArray,
            arrays[4] as IntArray, arrays[5] as LongArray, arrays[6] as IntArray, arrays[7] as IntArray,
            arrays[8] as IntArray,
        )
    }
}

/** Collects the rules of the lists for a [RuleIndex] */
internal class RuleCompiler(private val domainRef: (DomainList) -> Int) {
    private class Entry(val key: Long, val rule: Int, val exclusions: Int)

    private val ruleIds = HashMap<String, Int>()
    private val pool = ByteList(16 * 1024)
    private val offsets = IntList(1024).apply { add(0) }
    private val specific = ArrayList<Entry>()
    private val exceptions = ArrayList<Entry>()
    private val high = ArrayList<Entry>()
    /** An exception without domains (`#@#+js()`, `#@?#selector`): the rule applies nowhere */
    private val globalExceptions = HashSet<Int>()

    /** Adds the rule of the text [entry] (a scriptlet's name and args, a procedural filter's selector) */
    fun add(entry: String, domains: DomainList?, isException: Boolean) {
        val rule = ruleId(entry)
        val include = domains?.include.orEmpty()
        val exclude = domains?.exclude.orEmpty()
        if (isException) {
            if (include.isNotEmpty()) {
                for (domain in include) exceptions += Entry(Hashing.domain(domain), rule, -1)
            } else if (exclude.isEmpty()) {
                globalExceptions += rule
            }
            return
        }
        val exclusions = if (exclude.isEmpty()) -1 else domainRef(DomainList(emptyList(), exclude))
        if (include.isNotEmpty()) {
            for (domain in include) specific += Entry(Hashing.domain(domain), rule, exclusions)
            return
        }
        high += Entry(0, rule, exclusions)
    }

    private fun ruleId(entry: String): Int = ruleIds.getOrPut(entry) {
        for (b in entry.toByteArray(Charsets.UTF_8)) pool.add(b)
        offsets.add(pool.size)
        offsets.size - 2
    }

    /** The distinct rules (not the exceptions), for the app to compile before [build] */
    fun rules(): List<String> = ArrayList(ruleIds.keys)

    fun build(): RuleIndex {
        fun usable(entries: List<Entry>) = entries.filter { it.rule !in globalExceptions }.sortedBy { it.key }
        val specificEntries = usable(specific)
        val highEntries = usable(high)
        val exceptionEntries = exceptions.sortedBy { it.key }
        return RuleIndex(
            rulePool = pool.toArray(), ruleOffsets = offsets.toArray(),
            specificKeys = LongArray(specificEntries.size) { specificEntries[it].key },
            specificRules = IntArray(specificEntries.size) { specificEntries[it].rule },
            specificExclusions = IntArray(specificEntries.size) { specificEntries[it].exclusions },
            exceptionKeys = LongArray(exceptionEntries.size) { exceptionEntries[it].key },
            exceptionRules = IntArray(exceptionEntries.size) { exceptionEntries[it].rule },
            highRules = IntArray(highEntries.size) { highEntries[it].rule },
            highExclusions = IntArray(highEntries.size) { highEntries[it].exclusions },
        )
    }
}
