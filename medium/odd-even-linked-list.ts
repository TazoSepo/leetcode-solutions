class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function oddEvenList(head: ListNode | null): ListNode | null {
  if (!head) {
    return null;
  }
  if (!head.next) {
    return head;
  }

  let insert = head;
  let size = 1;

  while (insert.next) {
    insert = insert.next;
    size++;
  }

  let read = head;

  insert.next = read.next;
  read.next = read.next?.next;
  insert = insert.next;
  insert.next = null;
  read = read.next;

  let stopNode = insert;

  while (read !== stopNode && read.next !== stopNode) {
    insert.next = read.next;
    read.next = read.next?.next;
    insert = insert.next;
    insert.next = null;
    read = read.next;
  }

  return head;
}
