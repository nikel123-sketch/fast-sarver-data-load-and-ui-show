import { use, useState } from "react";


const Users = ({ userspromise }) => {
    const olduser = use(userspromise);
    const [newusers,setnewusers]=useState(olduser)
    console.log(newusers)
    // -------the hendle------------
    const hendleadduser=(e)=>{
      e.preventDefault()
     const name=e.target.name.value;
     const email=e.target.email.value;
    //  console.log(name,email)
    const newuser={name,email}

    fetch("http://localhost:4000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newuser),
    })
      .then((res) => res.json())
      .then(data=>{
        console.log(data)
        const NewPerson=[...olduser,data];
        setnewusers(NewPerson)
      })
    }
    // ------
  return (
    <div>
      <h1>add user info</h1>
      <div>
        <form onSubmit={hendleadduser}>
          <input name="name" placeholder="name" type="text" />
          <br />
          <input name="email" placeholder="email" type="email" />
          <br />
          <button>add user</button>
        </form>
      </div>
      <h1>this is users</h1>
      <div>
        {olduser.map((data) => (
          <p key={data.id}>
            name:{data.name} email:{data.email}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;