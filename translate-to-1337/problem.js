/*
 * An angry wizard cast a spell on your friend. Your buddeh can now only speak in gibberish.
 * However, after tracking down the wizard, you've found his translation scroll.
 * 
 * There are four conditions:
 * 1) You must not repeat the same key consecutively if there are more than one
 *    (the order of keys in the scroll is important!)
 *    Ex: to_leet('aaaa') => '4@4@'
 * 
 * 2) The input will consist only of lowercase alphabetical characters(a-z) and single spaces.
 *    Ex: to_leet('a a a a a a a') => '4 @ 4 @ 4 @ 4'
 * 
 * 3) If a key does not exist for a character, keep the character as is
 *    Ex: to_leet('mama') => 'm4m@'
 * 
 * 4) The strings must represent the key(s) on the scroll, meaning that certain
 *    characters might have to be escaped.
 */

function to_leet(str) {
  // Your solution here
}