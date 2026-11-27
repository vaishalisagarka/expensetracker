import ExpenseForm from "../components/ExpenseForm";
import { useTheme } from "../context/ThemeContext";
import "../styles/addExpensepage.css"


function AddExpensepage(){
    const { theme } = useTheme();
    return(
        <div className={`addexpense-page ${theme}` }>
        
        <ExpenseForm/>
        </div>
    );
}

export default AddExpensepage