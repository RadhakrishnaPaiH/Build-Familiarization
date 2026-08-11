// import './App.css';
// import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
// import React from 'react';

// const About = React.lazy(() => import("./About"))

// function App() {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     console.log("Effect Happened")
//   }, [count])
  
//   // useEffect(() => {
//   // const timer = setInterval(() => {
//   //   console.log("Running...");
//   // }, 1000);

//   // return () => {
//   //   clearInterval(timer);
//   // };
//   // }, [count]);

//   return (
//     <>
//     <h1>Counter App</h1>
//     <button onClick={() => setCount(prev => prev+1)}>Increase</button>
//     <p>{count}</p>
//     </>
//   );
// }

// export default App;

// function App(){
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then (response => response.json())
//       .then(data => {setProducts(data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError("Failed to Fetch Products");
//         setLoading(false);
//       });
//   },[])

//   function LoadingProduct(){
//     return (
//       <>
//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         products.map((product) => (
//           <h2 key={product.id}>{product.title}</h2>
//         ))
//       )}
//       </>
//     );
//   }
//   return (
//     <>
//       <LoadingProduct />
//     </>
//   )
// }

// export default App;

////React.memo, useMemo, useCallBack

// function App(){
//   const Child = React.memo(
//     function Child({onClick}){
//       console.log("Child rendered");
//       return (<button onClick={onClick}>Child</button>)
//     }
//   );

//   const [count, setCount] = useState(0);
  
//   const handleClick = useCallback(()=>{
//     console.log("Clicked");
//   },[])

//   return (
//     <>
//       <button onClick={handleClick}>Parent</button>
//       <button onClick={() => setCount(prev => prev + 1)}>
//         Increase {count}
//       </button>
//       <Child onClick={handleClick} />
//     </>
//   )

// }

// export default App;

// const Child = React.memo(function Child({onClick}) {
//   console.log("Child rendered");

//   return <button onClick={onClick}>Child</button>;
// });

// function App() {
//   const [count, setCount] = useState(0);

//   console.log("App rendered");

//   const handleClick = useCallback(() => {
//     console.log("Clicked");
//   }, []);

//   return (
//     <>
//       <button onClick={() => setCount(prev => prev + 1)}>
//         Increase {count}
//       </button>

//       <Child onClick={handleClick}/>

//       <Suspense fallback={<p>Loading...Loading...</p>}>
//         <About />
//       </Suspense>
//     </>
//   );
// }

// export default App;

import React, { useState, useMemo, useCallback } from 'react'
import ProductCard from './components/ProductCard';

const products = [
  {
    id: 1,
    name: "Anna",
    price: 20,
    category: "A"
  },
  {
    id: 2,
    name: "Yu Xian",
    price: 20,
    category: "Y"
  },
  {
    id: 3,
    name: "Shreya",
    price: 25,
    category: "S"
  },
  {
    id: 4,
    name: "Anu",
    price: 30,
    category: "A"
  },
  {
    id: 5,
    name: "Tara",
    price: 10,
    category: "T"
  }
];

function App() {
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");
  console.log("App rendered");

  const onAdd = useCallback((product)=>{
    console.log(`Product ${product.name} Added!`)
  },[])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => 
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  },[search]);
  
  return (
    <>
    <input value={search} onChange={(e) => setSearch(e.target.value)} />
    
    <button onClick={() => setCount(prev => prev+1)}>Increase Count [{count}]</button>
    
    {filteredProducts.map((product) => (
      <>
      <ProductCard key={product.id} product={product} onAdd={onAdd}/>
      </>
    ))}
    </>
  )
}

export default App