class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const compareSet = new Set()
        for (let i = 0; i < nums.length; i++) {
            if (compareSet.has(nums[i])) return true
            compareSet.add(nums[i])
        }
        return false
    }
}
