'use client';
import Link from "next/link";
import MealsTable from "../components/MealsTable";
import AddMealsForm from "../components/AddMealsForm";
import { useState } from "react";

export default function LogMeals() {
    const [formVisibility, setFormVisibility] = useState(false);

    return (
        <>
            <h1>Log Meals Page</h1>
            <br/>
            <Link href="/">Back to Home</Link>
            <br/>
            
            <button style={{ backgroundColor: 'beige', borderColor: '#000', padding: '10px' }} onClick={() => setFormVisibility(!formVisibility)}>
                {formVisibility ? 'Show Meals' : 'Add New Meal'}
            </button>
            {!formVisibility && <MealsTable />}
            {formVisibility && <AddMealsForm />}
        </>
    );
}