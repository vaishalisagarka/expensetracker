import { useEffect, useState } from "react";
import "../styles/ExpenseItemsPage.css"
import { useTheme } from "../context/ThemeContext";
import { FaPlus } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

const API_URL = "https://dummyjson.com/products";
const ITEMS_PER_PAGE=6;

function ExpenseItemsPage() {
    const {theme} = useTheme();

    const [products,setProducts] = useState([]);
    const [loading,setLoading] = useState(true);
    const [currentPage,setCurrentPage] = useState(1);

    const fetchProducts = async () => {
        try{
            const response = await fetch(API_URL);

            if(!response.ok){
                throw new Error("Could not load expense items");
            }

            const data = await response.json();
            setProducts(data.products);
        }catch(fetchError){
            console.log(fetchError.message);
        }finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchProducts();
    },[]);

    const totalpages = Math.ceil(products.length / ITEMS_PER_PAGE);
    console.log(totalpages);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    console.log(startIndex);

    const visibleProducts = products.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );
    
  return (
    
    <main className={`expense-items ${theme}`}>
        <header className="items-header">
            <div className="items-heading">
                <h1>Expense Items</h1>
                <span>Browse items and their prices from the API.</span>
            </div>
            <button
            className="add-item-button"
            aria-label="Add expense item"
            >
            <FaPlus aria-hidden="true"/>
            <span>Add Item</span>
            </button>            
        </header>

        <div className="item-form-overlay">
          <section className="item-form-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-form-title"
          >
            <div className="item-form-heading">
                <div>
                    <span className="item-form-eyebrow">NEW ENTRY</span>
                    <h2 id="item-form-title">Add expense item</h2>
                    <p>Enter the details for the item you want to track.</p>
                </div>
                <button
                    className="close-item-form"
                    aria-label="Close form"
                    >
                    <FaXmark aria-hidden="true"/>
                </button>
            </div>

            <form className="item-form">
                <label htmlFor="item-amount">Amount</label>
                <div className="amount-input">
                    <span aria-hidden="true">$</span>
                    <input 
                    id="item-amount"
                    name="amount"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"/>
                </div>

                <label htmlFor="item-type">Type</label>
                <select id="item-type" name="type" defaultValue="">
                    <option value="" disabled>
                        Select a type
                    </option>
                    <option value="food">Food</option>
                    <option value="shopping">Shopping</option>
                    <option value="transportation">Transportation</option>
                    <option value="utilities">Utilities</option>
                    <option value="other">Other</option>
                </select>

                <label htmlFor="item-title">Title</label>
                <input
                id="item-title"
                name="title"
                type="text"
                placeholder="e.g. Weekly groceries"/>

                <label htmlFor="item-description">Description</label>
                <textarea
                id="item-description"
                name="description"
                rows="4"
                placeholder="Add a few details about this expense..."/>

                <div className="item-form-actions">
                    <button
                    type="button"
                    className="cancel-item-button">Cancel</button>
                    <button type="button" className="save-item-button">
                        Save item
                    </button>
                </div>
            </form>
          </section>
        </div>

        {loading && <p className="items-message">Loading items...</p>}

        {!loading && (
                <section className="items-grid">
                    {visibleProducts.map((product) => (
                        <article className="item-card" key={product.id}>
                            <div className="item-card-top">
                                <span>{product.category}</span>
                                <strong>${product.price}</strong>
                            </div>
                            <h2>{product.title}</h2>
                            <p>{product.description}</p>
                        </article>
                    ))}
                </section>
            )}

            {!loading && totalpages > 1 && (
                <div className="pagination">
                    <button type="button" 
                    onClick={() => setCurrentPage((page) => page - 1)}
                    disabled={currentPage === 1}> Previous</button>

                    <span>Page {currentPage} of {totalpages}                       
                    </span>

                    <button type="button" 
                    onClick={() => setCurrentPage((page) => page + 1)}
                    disabled={currentPage === totalpages}>Next</button>
                </div>
            )}
    </main>
    
  )
}

export default ExpenseItemsPage
