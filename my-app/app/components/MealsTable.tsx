export default function MealsTable() {
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Sl. No.</th>
                        <th>Date and time</th>
                        <th>Type of meal</th>
                        <th>Food item</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>2024-06-01 08:00 AM</td>
                        <td>Breakfast</td>
                        <td>Oatmeal</td>
                        <td>Edit</td>
                        <td>Delete</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>2024-06-01 12:30 PM</td>
                        <td>Lunch</td>
                        <td>Grilled Chicken Salad</td>
                        <td>Edit</td>
                        <td>Delete</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}