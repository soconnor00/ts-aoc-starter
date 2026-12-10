import { Circular, Node } from 'singlie';

// Note: type assertions are used in various places because Node<T>.next
// is guaranteed to be a Node<T> in a circular linked list

// Waypoints ordered by placement in field
const waypointOrder = ['r', 'o', 'y', 'g', 'b', 'v'] as const;

type Waypoint = typeof waypointOrder[number];

// Circular linked list to represent waypoint layout on field
const waypointList = new Circular<string>().append(...Object.keys(waypointOrder));

/**
 * Get the distance from the current waypoint to the next waypoint.
 * @param currWaypoint Current waypoint (as list node)
 * @param nextWaypoint Next waypoint (as number)
 * @returns Distance from current waypoint to next waypoint
 */
const getDist = (currWaypoint: Node<string>, nextWaypoint: string) => {
  // If next waypoint is same color as current waypoint,
  // go to the next waypoint of that color
  let dist = 1;
  currWaypoint = currWaypoint.next!
  while (currWaypoint.value !== nextWaypoint) {
    currWaypoint = currWaypoint.next!;
    dist++;
  }
  return dist;
}

/**
 * Traverse the waypoint list by the specified distance.
 * @param currWaypoint Current waypoint (as list node)
 * @param dist Distance to traverse
 * @returns Node at end of traversal distance
 */
const traverseWaypointList = (currWaypoint: Node<string>, dist: number) => {
  for (let i = 0; i < dist; i++) {
    currWaypoint = currWaypoint.next!;
  }
  return currWaypoint;
}

/**
 * Get total distance a program would cause the robot to travel.
 * @param input Program the robot will follow
 * @returns Total distance traveled
 */
const getDistanceTraveled = (input: string) => {
  let currWaypoint = waypointList.head!;
  let totalDist = 0;
  [...input].forEach((char) => {
    const thisDist = getDist(currWaypoint, char);
    currWaypoint = traverseWaypointList(currWaypoint, thisDist);
    totalDist += thisDist;
  })
  return totalDist;
}

export const part1 = (input: string) => {
  return getDistanceTraveled(input);
}

/**
 * Comparator function that sorts a program into one that maximizes
 * the distance the robot travels.
 */
const distanceMaximizingWaypointSort = (a: Waypoint, b: Waypoint) => {
  const distanceMaximizingWaypointWeights = { 'r': 0, 'o': 5, 'y': 4, 'g': 3, 'b': 2, 'v': 1 };
  return distanceMaximizingWaypointWeights[a] - distanceMaximizingWaypointWeights[b]
}

export const part2 = (input: string) => {
  // Input string characters will always be waypoints
  const sortedInput = [...input].sort((a, b) => distanceMaximizingWaypointSort(a as Waypoint, b as Waypoint)).join('');
  return getDistanceTraveled(sortedInput);
}