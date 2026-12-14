class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
         
         // Associate the position and speed
        const cars = position.map((pos, i) => [pos, speed[i]]);

        // Process cars from closest to the destination to farthest.
        // Sort based on the position
        cars.sort((a, b) => b[0] - a[0]);

        let fleets = 0;
        let slowestArrivalTime = 0;

        for (const [pos, carSpeed] of cars) {

            //calclate arival time
            const arrivalTime = (target - pos) / carSpeed;

            // If this car takes longer, it cannot catch the fleet ahead.
            // Otherwise, it catches that fleet and joins it.
            // group based on arrival time
            if (arrivalTime > slowestArrivalTime) {
                fleets++;
                slowestArrivalTime = arrivalTime;
            }
        }

        return fleets;

    }
}
