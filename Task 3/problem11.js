const students = [
  {
    student: "student1",
    marks: {
      subject1: 44,
      subject2: 56,
      subject3: 87,
      subject4: 97,
      subject5: 37
    }
  },
  {
    student: "student2",
    marks: {
      subject1: 44,
      subject2: 56,
      subject3: 87,
      subject4: 97,
      subject5: 37
    }
  },
  {
    student: "student3",
    marks: {
      subject1: 44,
      subject2: 56,
      subject3: 87,
      subject4: 97,
      subject5: 37
    }
  }
];

const result = students.map(item => {
  const marksArr = Object.values(item.marks); 
  const total = marksArr.reduce((acc, curr) => acc + curr, 0); 
  const avg = total / marksArr.length; 

  return {
    [item.student]: { average: avg }
  };
});

console.log(result);
