function charCount(str) {
    let counts = {};
    // Chỉ lấy ký tự chữ cái và chuyển sang chữ thường [cite: 25]
    let cleanStr = str.toLowerCase().replace(/[^a-z]/g, ""); 
    
    for (let char of cleanStr) {
        counts[char] = (counts[char] || 0) + 1;
    }

    // Chuyển object thành mảng để sắp xếp theo giá trị (tần suất) giảm dần [cite: 26]
    return Object.fromEntries(
        Object.entries(counts).sort((a, b) => b[1] - a[1])
    );
}
function findLongestShortest(arr) {
    if (!arr || arr.length === 0) return null; // Trả về null nếu mảng rỗng [cite: 36]

    let longest = arr[0];
    let shortest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i].length > longest.length) {
            longest = arr[i]; // Lấy chuỗi đầu tiên nếu cùng độ dài [cite: 36]
        }
        if (arr[i].length < shortest.length) {
            shortest = arr[i];
        }
    }

    return {
        longest: longest,
        longestLen: longest.length,
        shortest: shortest,
        shortestLen: shortest.length
    };
}
function normalizeNames(arr) {
    if (arr.length === 0) return [];

    return arr
        .map(name => {
            // Trim và thay thế nhiều khoảng trắng giữa các từ bằng 1 khoảng trắng [cite: 46]
            let cleanName = name.trim().replace(/\s+/g, " ");
            if (cleanName === "") return null;

            // Viết hoa chữ cái đầu của mỗi từ [cite: 46]
            return cleanName
                .split(" ")
                .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                .join(" ");
        })
        .filter(name => name !== null) // Bỏ qua phần tử rỗng [cite: 47]
        .sort(); // Sắp xếp theo bảng chữ cái [cite: 46]
}