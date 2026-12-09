class RecentCounter {
  recentCalls: number[];

  constructor() {
    this.recentCalls = [];
  }

  ping(t: number): number {
    this.recentCalls.push(t);

    let leftNum = t - 3000;
    let counter = 0;

    for (const call of this.recentCalls) {
      if (call >= leftNum && call <= t) counter++;
    }

    return counter;
  }
}

let recentCounter = new RecentCounter();
console.log(recentCounter.ping(1));
console.log(recentCounter.ping(100));
console.log(recentCounter.ping(3001));
console.log(recentCounter.ping(3002));
