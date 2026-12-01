import { useParams } from "react-router-dom"
import "../styles/ExpenseDetails.css"
import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

function ExpenseDetails() {
    const {theme} = useTheme();
    const {id} = useParams();
    const [expense,setExpense] = useState(null);

    useEffect(() => {
        const expenses = JSON.parse(localStorage.getItem('expenses') || '[]');
        const savedExpense = expenses.find((item) => String(item.id) === id);

        //eslint-disable-next-line react-hooks/set-state-in-effect
        setExpense(savedExpense || null);
    },[id]);

  return (
    <div className={`details ${theme}`}>
    <div className={`expense-details ${theme}`}>
        <h1>Expense Details</h1>
            <div className={`details-card ${theme}`}>
                <p><strong>Amount:</strong> ₹{expense?.amount}</p>
                <p><strong>Description:</strong> {expense?.description}</p>
                <p><strong>Date:</strong> {expense?.date}</p>
                <p><strong>Category:</strong> {expense?.category}</p>
            </div>
    </div>
    </div>
   
    
  )
}

export default ExpenseDetails
