let states = ["Assam", "Bihar", "Odisha", "Uttar Pradesh", "Kerala", "Goa", "Manipur"];

let result = states.filter(state => !["A","E","I","O","U"].includes(state[0].toUpperCase()));

console.log(result);
