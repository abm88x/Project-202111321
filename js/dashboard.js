// Lab 8 - Analytics dashboard
// The data below is the result of the SQL queries in sql/lab8.sql

// KPI query results
const kpi = {
    total_revenue: 10325.00,
    number_of_orders: 3,
    number_of_customers: 1,
    avg_order_value: 3441.67
};

// Top-selling products (with category for the filter)
const topProducts = [
    { name: "Dell Laptop", category: "Computers", units_sold: 2 },
    { name: "Wireless Mouse", category: "Accessories", units_sold: 1 },
    { name: "HP Laptop", category: "Computers", units_sold: 1 },
    { name: "Keyboard", category: "Accessories", units_sold: 1 }
];

// Revenue by category
const revenueByCategory = [
    { category_name: "Computers", category_revenue: 9997.00 },
    { category_name: "Accessories", category_revenue: 328.00 }
];

// Monthly sales trend
const monthlySales = [
    { month: "2026-12", monthly_revenue: 10325.00 }
];

// Order status distribution
const orderStatus = [
    { status: "Pending", orders: 2 },
    { status: "Shipped", orders: 1 }
];

// Show KPI numbers
document.getElementById("kpi-revenue").textContent = "AED " + kpi.total_revenue.toFixed(2);
document.getElementById("kpi-orders").textContent = kpi.number_of_orders;
document.getElementById("kpi-customers").textContent = kpi.number_of_customers;
document.getElementById("kpi-aov").textContent = "AED " + kpi.avg_order_value.toFixed(2);

// Line chart - monthly revenue
new Chart(document.getElementById("monthly-chart"), {
    type: "line",
    data: {
        labels: monthlySales.map(m => m.month),
        datasets: [{ label: "Revenue (AED)", data: monthlySales.map(m => m.monthly_revenue) }]
    }
});

// Horizontal bar chart - top products
const productsChart = new Chart(document.getElementById("products-chart"), {
    type: "bar",
    data: {
        labels: topProducts.map(p => p.name),
        datasets: [{ label: "Units sold", data: topProducts.map(p => p.units_sold) }]
    },
    options: { indexAxis: "y" }
});

// Pie chart - revenue by category
new Chart(document.getElementById("category-chart"), {
    type: "pie",
    data: {
        labels: revenueByCategory.map(c => c.category_name),
        datasets: [{ data: revenueByCategory.map(c => c.category_revenue) }]
    }
});

// Column chart - order status
new Chart(document.getElementById("status-chart"), {
    type: "bar",
    data: {
        labels: orderStatus.map(s => s.status),
        datasets: [{ label: "Orders", data: orderStatus.map(s => s.orders) }]
    }
});

// Filter - show only products from the chosen category
document.getElementById("category-filter").addEventListener("change", e => {
    const category = e.target.value;
    const list = category === "All"
        ? topProducts
        : topProducts.filter(p => p.category === category);
    productsChart.data.labels = list.map(p => p.name);
    productsChart.data.datasets[0].data = list.map(p => p.units_sold);
    productsChart.update();
});
