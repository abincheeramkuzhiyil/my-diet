export default function AddMealsForm() {
    return (
        <>
            <form style={{ border: '1px solid black', padding: '10px', marginTop: '20px' }}>

                <div>
                    <label htmlFor="datetime">Date and Time:</label>
                    <input type="datetime-local" name="datetime" id="datetime" required />
                </div>

                <div>
                    <label htmlFor="mealType">Type of Meal:</label>
                    <select name="mealType" id="mealType" required>
                        <option value="breakfast">Breakfast</option>
                        <option value="lunch">Lunch</option>
                        <option value="dinner">Dinner</option>
                        <option value="snack">Snack</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="foodItem">Food Item:</label>
                    <input type="text" name="foodItem" id="foodItem" required />
                </div>

                <div>
                    <button type="submit" style={{ backgroundColor: 'lightgreen', borderColor: '#000', padding: '5px', marginTop: '10px' }}>Submit</button>
                </div>

            </form>
        </>
    );
}