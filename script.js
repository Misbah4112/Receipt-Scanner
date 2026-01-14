async function scanReceipt(){
const fileInput = document.getElementById("fileInput").files[0];
document.getElementById("text").innerHTML = "Scanning...";
const res = await Tesseract.recognize(fileInput,"eng");
const text = res.data.text;
document.getElementById("text").innerHTML = `<pre>${text}</pre>`;
const info = extractInfo(text);
saveExpenses(info);
showSummary();  
}

function extractInfo(text){
    const amount = text.match(/\d+\.\d{2}/);
const date = text.match(/\d{2}[\/-]\d{2}[\/-]\d{4}/);

        return {
            amount: amount ? parseFloat(amount[0]) : 0,
            date: date ? date[0] : 'Unknown'
        };
    }

    function saveExpenses(info){
const expenses = JSON.parse(localStorage.getItem("expenses") || "[]");
expenses.push(info);
localStorage.setItem("expenses", JSON.stringify(expenses));
    }

    function showSummary(){
const expenses = JSON.parse(localStorage.getItem("expenses") || "[]");
const total = expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2);
document.getElementById("summary").innerHTML=`<h3>Total Expenses: $${total}</h3>
<h4>All Receipts:</h4>
${expenses.map(exp => `<div>Date: ${exp.date}<br>Amount: $${exp.amount.toFixed(2)}</div>`).join('')}
`  ; 

if(total > 1000){
    alert("Warning: High Expenses!");
}
drawChart();
    }

function drawChart(){
    const expenses = JSON.parse(localStorage.getItem("expenses") || "[]");
new Chart(document.getElementById("chart"),{
    type:"bar",
    data:{
        labels: expenses.map(e=> e.date),
        datasets:[{
            label:"Expenses",
            data: expenses.map(e=> e.amount),
            backgroundColor:"rgba(75, 192, 192, 0.2)",    
        }]
    }
});

}
