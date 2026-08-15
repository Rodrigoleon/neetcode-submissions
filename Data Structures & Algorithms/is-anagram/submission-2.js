class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    // Brute Force Solution with Sorting.
    // isAnagram(s, t) {
    //     const test = []
    //     const test2 = []
    //     for (let i = 0; i < s.length; i++) {
    //         test.push(s[i])
    //     }

    //     for (let i = 0; i < t.length; i++) {
    //         test2.push(t[i])
    //     }

    //     const string = test.sort().join("")
    //     const string2 = test2.sort().join("")

    //     return string === string2

    // }
    // Without sorting. But with a map.
    // The actual answer likely better with just an object.
    isAnagram(s, t) {
        const sMap = new Map()
        const tMap = new Map()

        for (let i = 0; i < s.length; i++) {
            if (sMap.has(s[i])) {
                sMap.set(s[i], sMap.get(s[i])+1)
            } else {
                sMap.set(s[i], 1)
            }
            
        }
        for (let i = 0; i < t.length; i++) {
            if (tMap.has(t[i])) {
                tMap.set(t[i], tMap.get(t[i])+1)
            } else {
                tMap.set(t[i], 1)
            }
        }

        if (tMap.size != sMap.size) return false

        for (const [x,y] of tMap) {
            if (sMap.get(x) !== y) {
                return false
            }
        }
        return true
    }
}
