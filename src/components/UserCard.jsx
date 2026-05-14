// function UserCard(){
//     return (
//         <h4>Hello Good morning!</h4>
//     )
// }

// export default UserCard ;





// import image from "../assets/cartoon.jpg";

// function UserCard() {
//   return (
//     <div>
//       <h1>Cartoon Lover</h1>

//       <img
//         src={image}
//         alt="cartoon"
//         style={{ width: "300px" }}
//       />
//     </div>
//   );
// }

// export default UserCard;





function UserCard({ image, title, price }) {
  return (
    <div>
      <img src={image} width="200" />

      <h2>{title}</h2>

      <p>₹{price}</p>
    </div>
  );
}

export default UserCard;