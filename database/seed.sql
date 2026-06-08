insert into problems (slug, title, difficulty, topics, companies, prompt, examples, constraints, acceptance_rate)
values
(
  'two-sum',
  'Two Sum',
  'Easy',
  array['Arrays', 'Hashing'],
  array['Amazon', 'Google'],
  'Given an array of integers and a target, return indices of two numbers that add up to the target.',
  '[{"input":"nums = [2,7,11,15], target = 9","output":"[0,1]"}]',
  array['2 <= nums.length <= 10^4', 'Exactly one valid answer exists.'],
  81.24
),
(
  'validate-binary-search-tree',
  'Validate Binary Search Tree',
  'Medium',
  array['Trees', 'BST', 'Recursion'],
  array['Microsoft', 'Meta'],
  'Determine whether a binary tree satisfies the binary search tree ordering invariant.',
  '[{"input":"root = [2,1,3]","output":"true"}]',
  array['0 <= number of nodes <= 10^4'],
  63.10
),
(
  'course-schedule',
  'Course Schedule',
  'Medium',
  array['Graphs', 'Topological Sort'],
  array['Google', 'Uber'],
  'Given course prerequisites, determine whether all courses can be completed.',
  '[{"input":"numCourses = 2, prerequisites = [[1,0]]","output":"true"}]',
  array['1 <= numCourses <= 2000'],
  58.42
);
