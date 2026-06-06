import Hello from "@/components/page";

const Home =async () => {
    console.log("Home page");


    const response =await fetch("http://localhost:3000/api/books");
   const books =await response.json();
    return (
        <main>
        <div className="text-3xl underline">Home</div>
        <Hello />

           <code>
               {JSON.stringify(books, null, 2)}
           </code>
        </main>





    )
}
export default Home
