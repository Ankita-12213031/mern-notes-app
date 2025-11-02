import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import 'animate.css/animate.min.css';

export default function AddForm() {
    const [note, setNote] = useState({
        title: "",
        details: "",
    });

    const changeHandler = (event) => {
      const { name, value} = event.target;
      setNote( {...note, [name]: value});
    };

    const navigate = useNavigate();
    const submitHandler = async (event) => {
      event.preventDefault();
      
      // Validate form
      if (!note.title || !note.details) {
        Swal.fire({
          icon: 'error',
          title: 'Validation Error',
          text: 'Please fill in both title and details'
        });
        return;
      }

      try {
        const response = await axios.post('http://localhost:3000/addNote', note);
        if (response.data) {
          navigate('/');
          Swal.fire({
            icon: 'success',
            title: 'Your note has been added successfully!',
            showClass: {
              popup: 'animate__animated animate__fadeInDown'
            },
            hideClass: {
              popup: 'animate__animated animate__fadeOutUp'
            }
          });
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to save note. Please try again.'
        });
        console.error('Error saving note:', error);
      }
    };

    return (
        <div>
            <h1 className="headline">
                Add <span>Notes</span>
            </h1>
            <form className="note-form" onSubmit={submitHandler}>
                <input
                    type="text"
                    name="title"
                    value={note.title}
                    onChange={changeHandler}
                    placeholder="Title of Note ..."
                    required
                />
                <textarea
                    name="details"
                    rows="5"
                    value={note.details}
                    onChange={changeHandler}
                    placeholder="Describe Your Note ..."
                    required
                ></textarea>
                <button type="submit">Save Note</button>
            </form>
        </div>
    );
}
