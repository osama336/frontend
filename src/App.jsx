import axios from 'axios'
import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'

function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState({ name: "", email: "" })
  const [editId, setEditId] = useState(null)

  const fetchStudent = async () => {
    try {
      const res = await axios.get("https://backend-d76o.onrender.com/students")
      setStudents(res.data)

    } catch (error) {

    }
  }

  useEffect(() => {
    fetchStudent()
  }, [])

  const handelnamechange = (e) => {
    setForm({ ...form, name: e.target.value });
  };

  const handelemailchange = (e) => {
    setForm({ ...form, email: e.target.value });
  };

  const editStudent = (student) => {
    setForm({ name: student.name, email: student.email });
    setEditId(student._id);
  };

  const handleSubmit = async () => {
    try {
      if (editId) {
        const res = await axios.put(`https://backend-d76o.onrender.com/${editId}`, form);
        setStudents(students.map((s) => (s._id === editId ? res.data : s)));
        setEditId(null);
      } else {
        const res = await axios.post("https://backend-d76o.onrender.com/", form);
        setStudents([...students, res.data]);
      }
      setForm({ name: "", email: "" });
    } catch (err) {
      console.error(err);
    }
  };


  const DeleteStudent = async (id) => {
    try {
      await axios.delete(`https://backend-d76o.onrender.com/${id}`);
      fetchStudent()
    } catch (err) {
      console.error(err);
    }
  };


  return (
    <>
      <div style={{ margin: "50px" }}>
        <h2>Student Manger</h2>
        <input type="text"
          value={form.name}
          onChange={handelnamechange}
          placeholder='Enter name' />
        <input type="text"
          value={form.email}
          onChange={handelemailchange}
          placeholder='Enter email' />
        <button onClick={handleSubmit}>{editId ? "Update" : "Add"}</button>
      </div>
      <ul> {students.map((s) => <li key={s._id}>{s.name} {s.email}
        <button onClick={() => editStudent(s)}>Edit</button>
        <button onClick={() => DeleteStudent(s._id)}>Delete</button>

      </li>)} </ul>
    </>
  )
}

export default App