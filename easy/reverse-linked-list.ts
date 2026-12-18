class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function reverseList(head: ListNode | null): ListNode | null {
  if (!head || !head.next) return head;

  let it = head;
  let vals = [];

  while (it) {
    vals.push(it.val);
    it = it.next;
  }

  it = head;

  while (it) {
    let value = vals.pop();
    it.val = value;
    it = it.next;
  }

  return head;
}
