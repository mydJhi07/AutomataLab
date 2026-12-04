export function createDemo() {
  return { tape: [...'1111'], head: 0, steps: 0, accepted: false };
}

// On blank, enter the accepting state without moving the head.
export function stepDemo(machine: ReturnType<typeof createDemo>) {
  if (machine.accepted) return machine;
  const steps = machine.steps + 1;
  if (machine.head === machine.tape.length) return { ...machine, steps, accepted: true };
  const tape = machine.tape.slice();
  tape[machine.head] = tape[machine.head] === '1' ? '0' : '1';
  return { tape, steps, head: machine.head + 1, accepted: false };
}
