This project demonstrates two approaches to detect duplicate `invoiceId`s from large datasets (~400K records):

- 🐢 `using_array.js`: Naive approach using `Array.indexOf()`  
- ⚡ `using_map.js`: Optimized approach using a JavaScript object (`Map`-like) for counting

## 🧪 Dataset

Synthetic dataset of 400,000 payment records split into 400 chunks (JSON files).

> **Disclaimer**:  
> The dataset is **synthetically generated using ChatGPT** and does not represent any real-world data.

## 🚀 How to Run

```bash
node using_array.js
# or
node using_map.js