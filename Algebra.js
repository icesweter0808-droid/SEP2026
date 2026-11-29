
 
// Get the input elements
const fixedCostInput = document.getElementById("fixedCost");
const varCostInput = document.getElementById("varCost");
const sellPriceInput = document.getElementById("sellPrice");
const quantityInput = document.getElementById("quantity");
const targetProfitInput = document.getElementById("targetProfit");

// Get the button and result elements
const calculateBtn = document.getElementById("calculateBtn");

const resRevenue = document.getElementById("resRevenue");
const resCost = document.getElementById("resCost");
const resProfit = document.getElementById("resProfit");
const resBreakEven = document.getElementById("resBreakEven");
const resTargetUnits = document.getElementById("resTargetUnits");

// Calculate button
calculateBtn.addEventListener("click", function() {

    // Check input validation
    const form = document.getElementById("calculatorForm");

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Get input values
    const fixedCost = Number(fixedCostInput.value);
    const variableCost = Number(varCostInput.value);
    const sellingPrice = Number(sellPriceInput.value);
    const quantity = Number(quantityInput.value);
    const targetProfit = Number(targetProfitInput.value);

    // Calculate total revenue
    const totalRevenue = sellingPrice * quantity;

    // Calculate total cost
    const totalCost = fixedCost + (variableCost * quantity);

    // Calculate total profit
    const profit = totalRevenue - totalCost;

    // Display financial results
    resRevenue.textContent = "RM " + totalRevenue.toFixed(2);
    resCost.textContent = "RM " + totalCost.toFixed(2);
    resProfit.textContent = "RM " + profit.toFixed(2);

// Calculate break-even quantity
    if (fixedCost === 0 && sellingPrice >= variableCost) {
        resBreakEven.textContent = "0 units";
    } else if (sellingPrice > variableCost) {
        const breakEven = Math.ceil(
            fixedCost / (sellingPrice - variableCost)
        );
        resBreakEven.textContent = breakEven + " units";
    } else {
        resBreakEven.textContent = "Not achievable";
    }

    // Calculate minimum quantity for target profit
    if (fixedCost + targetProfit === 0 && sellingPrice >= variableCost) {
        resTargetUnits.textContent = "0 units";
    } else if (sellingPrice > variableCost) {
        const targetUnits = Math.ceil(
            (fixedCost + targetProfit) /
            (sellingPrice - variableCost)
        );
        resTargetUnits.textContent = targetUnits + " units";
    } else {
        resTargetUnits.textContent = "Not achievable";
    }

    // Generate selling price comparison
    generatePriceComparison(
        fixedCost,
        variableCost,
        quantity,
        sellingPrice
    );

});

// Reset results when the form is reset
document.getElementById("calculatorForm")
.addEventListener("reset", function() {

    resRevenue.textContent = "RM 0.00";
    resCost.textContent = "RM 0.00";
    resProfit.textContent = "RM 0.00";
    resBreakEven.textContent = "0 units";
    resTargetUnits.textContent = "0 units";

    // Reset selling price comparison table
    document.getElementById("comparisonBody").innerHTML = `
        <tr>
            <td colspan="5" class="center-text">
                Click "Calculate Profit" to generate
                selling price comparisons.
            </td>
        </tr>
    `;

});


 // Selling Price Comparison
function generatePriceComparison(fixedCost, variableCost, quantity, sellingPrice) {

    // Compare five selling prices around the entered price
    const prices = [
        sellingPrice - 10,
        sellingPrice - 5,
        sellingPrice,
        sellingPrice + 5,
        sellingPrice + 10
    ].filter(price => price >= 0);

    let tableRows = "";

    prices.forEach(function(price) {

        // Calculate total revenue
        const revenue = price * quantity;

        // Calculate total cost
        const totalCost = fixedCost + (variableCost * quantity);

        // Calculate net profit
        const profit = revenue - totalCost;

        // Calculate break-even quantity
        let breakEven;

        if (fixedCost === 0 && price >= variableCost) {
            breakEven = "0 units";
        } else if (price > variableCost) {
            breakEven = Math.ceil(
                fixedCost / (price - variableCost)
            ) + " units";
        } else {
            breakEven = "Not achievable";
        }

        // Highlight the original selling price
        const rowClass = price === sellingPrice
            ? 'class="highlight-row"'
            : "";

        tableRows += `
            <tr ${rowClass}>
                <td>${price.toFixed(2)}</td>
                <td>${revenue.toFixed(2)}</td>
                <td>${totalCost.toFixed(2)}</td>
                <td>${profit.toFixed(2)}</td>
                <td>${breakEven}</td>
            </tr>
        `;
    });

    document.getElementById("comparisonBody").innerHTML = tableRows;
}

