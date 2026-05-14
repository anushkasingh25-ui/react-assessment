// import"./App.css";
// import UserCard from "./components/UserCard";
// function App(){
//   return (
//     <div>
//       <h1>My first react project</h1>
//       <UserCard/>
//       <h2>Anushka</h2>
//     </div>
//   )
// }

// export default App;





// import "./App.css";
// import UserCard from "./components/UserCard";

// function App() {
//   return (
//     <div>
//       <UserCard />
//        <img
//         src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d"
//         alt="girl"
//         width="300"
//       />
//     </div>
//   );
// }

// export default App;




// import UserCard from "./components/UserCard";

// function App() {
//   const UseCard = [
//     {
//       id: 1,
//       title: "Phone",
//       price: 50000,
//       image:
//         "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
//     },

//     {
//       id: 2,
//       title: "Laptop",
//       price: 70000,
//       image:
//         "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
//     },
//   ];

//   return (
//     <div>
//       {UseCard.map((item) => (
//         <ProductCard
//           key={item.id}
//           title={item.title}
//           price={item.price}
//           image={item.image}
//         />
//       ))}
//     </div>
//   );
// }

// export default App;

// import ProfileCard from "./components/ProfileCard";
// import "./App.css";

// function App() {

//   return (
//     <div>

//       <ProfileCard
//         name="Anushka"
//         job="Frontend Developer"
//         image="https://i.pravatar.cc/150?img=5"
//       />

//       <ProfileCard
//         name="Rahul"
//         job="Backend Developer"
//         image="https://i.pravatar.cc/150?img=8"
//       />

//     </div>
//   );
// }

// export default App;




// dynamicaly 
// function ProfileCard(props) {

//   return (
//     <div className="card">

//       <img src={props.image} alt="profile" />

//       <h1>{props.name}</h1>

//       <p>{props.job}</p>

//       <button>Follow</button>

//     </div>
//   );
// }

// export default ProfileCard;


// 333333333333333333333###############################################################|#####################################################################################

// import StudentCard from "./components/StudentCard";

//  import "./App.css";

// function App() {
//   return (
//     <div className="container">
//         <StudentCard Name="Rinki"  Course="BCA" Roll="101"/>
//         <StudentCard Name="Rinku"  Course="MCA"  Roll="102"/>

            
      
//     </div>
//   )
// };
// export default App;



// ##############################################################################################################################


import React from 'react'

function App() {
  function handleclick(){
    alert("I am Clicked");
  }
  function handleMouse(){
    alert("how are you?")
  }

  function handleInputChange(){
    console.log("Input me value change huaa");
  }
  function  greet(name){
    alert("hello"+name);
  }
  
  return (
    <div>


<form>
  <input type='text' onChange={handleInputChange}/>
  </form>

      {/* <p onMouseDown={handleMouse}> hello i am para .</p>

      <button onClick={handleclick}>Click me </button> */}

      <button onClick={()=> greet ("Anushka")}>Greet</button>
    </div>
  )
}

export default App
