class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function deleteMiddle(head: ListNode | null): ListNode | null {
  if (!head.next) {
    return null;
  }

  let fast = head;
  let slow = head;

  while (fast && fast.next) {
    slow = slow?.next;
    fast = fast.next.next;
  }

  let iterator = head;
  while (iterator.next !== slow) {
    iterator = iterator?.next;
  }

  iterator.next = slow?.next;

  return head;
}
