// وظيفة البحث والفلترة المحسنة في نفس الصفحة
document.addEventListener("DOMContentLoaded", () => {
    
    // عناصر البحث
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    
    // كلمات مفتاحية شاملة للبحث
    const searchKeywords = {
        // كلمات عامة
        "عصري": ["عصري", "حديث", "مودرن", "عصرية", "حديثة"],
        "كلاسيكي": ["كلاسيكي", "تقليدي", "كلاسيك", "تراثي", "أصيل"],
        "فاخر": ["فاخر", "راقي", "أنيق", "فخم", "مميز", "حصري"],
        "مريح": ["مريح", "ناعم", "خفيف", "مرن", "قطني"],
        "رسمي": ["رسمي", "مكتبي", "عمل", "احترافي"],
        "يومي": ["يومي", "كاجوال", "عادي", "بسيط"],
        
        // ألوان
        "أبيض": ["أبيض", "ابيض", "بيضاء"],
        "أسود": ["أسود", "اسود", "سوداء"],
        "أزرق": ["أزرق", "ازرق", "زرقاء", "كحلي", "نيلي"],
        "رمادي": ["رمادي", "رصاصي", "سكني"],
        "بيج": ["بيج", "بني فاتح", "كريمي"],
        "بني": ["بني", "قهوائي", "كاكاو"],
        
        // أقمشة
        "قطن": ["قطن", "قطني", "قطنية"],
        "حرير": ["حرير", "حريري", "حريرية"],
        "صوف": ["صوف", "صوفي", "صوفية"],
        "كتان": ["كتان", "كتاني"],
        "كشمير": ["كشمير", "كاشمير"],
        
        // مناسبات
        "زفاف": ["زفاف", "عرس", "زواج", "عريس"],
        "عمل": ["عمل", "مكتب", "وظيفة", "شركة"],
        "مناسبة": ["مناسبة", "حفلة", "احتفال", "مناسبات"],
        "صيف": ["صيف", "صيفي", "حار", "خفيف"],
        "شتاء": ["شتاء", "شتوي", "دافئ", "سميك"],
        
        // أنواع المنتجات
        "ثوب": ["ثوب", "ثياب", "دشداشة", "جلابية"],
        "بدلة": ["بدلة", "بدل", "سوت", "طقم"],
        "معطف": ["معطف", "جاكيت", "كوت", "سترة"],
        "شال": ["شال", "شيلة", "غترة", "كوفية"],
        "زي": ["زي", "يونيفورم", "لباس", "ملابس"],
        "مدرسي": ["مدرسي", "مدرسة", "طلاب", "تعليمي"],
        
        // تفاصيل التصميم
        "ياقة": ["ياقة", "رقبة", "كولار"],
        "أكمام": ["أكمام", "كم", "أكمام طويلة", "أكمام قصيرة"],
        "جيوب": ["جيوب", "جيب", "خفية"],
        "أزرار": ["أزرار", "زر", "إغلاق"],
        "تطريز": ["تطريز", "مطرز", "نقش", "زخرفة"],
        
        // مقاسات
        "صغير": ["صغير", "S", "سمول"],
        "متوسط": ["متوسط", "M", "ميديوم"],
        "كبير": ["كبير", "L", "لارج"],
        "كبير جداً": ["كبير جداً", "XL", "اكس لارج"],
        
        // جودة
        "عالي الجودة": ["عالي الجودة", "جودة عالية", "ممتاز", "فاخر"],
        "مقاوم": ["مقاوم", "متين", "قوي", "يدوم"],
        "مضاد": ["مضاد", "مقاوم للماء", "مقاوم للتجعد"]
    };

    // ===============================
    // ===== بداية الكود المعدل =====
    // ===============================

    // وظيفة جديدة ومحسنة للحصول على المترادفات لكلمة واحدة فقط
    function getSynonymsForWord(word) {
        const lowerWord = word.toLowerCase();
        const synonymsSet = new Set([lowerWord]); // ابدأ بالكلمة نفسها

        for (const key in searchKeywords) {
            const synonyms = searchKeywords[key];
            if (synonyms.includes(lowerWord)) {
                // إذا كانت الكلمة هي إحدى المترادفات، أضف كل الكلمات في تلك المجموعة
                synonyms.forEach(s => synonymsSet.add(s.toLowerCase()));
                synonymsSet.add(key.toLowerCase()); // وأضف الكلمة الرئيسية للمجموعة
            }
        }
        return [...synonymsSet];
    }

    // وظيفة فلترة المنتجات مع منطق "AND" (و) بين الكلمات
    function filterProducts(query) {
        if (!query || query.trim() === "") {
            showAllProducts();
            return;
        }

        // تقسيم جملة البحث إلى كلمات فردية
        const queryWords = query.trim().toLowerCase().split(/\s+/);
        const productCards = document.querySelectorAll(".product-card");
        let visibleCount = 0;

        productCards.forEach(card => {
            const productName = card.querySelector("h4")?.textContent.toLowerCase() || "";
            const productPrice = card.querySelector(".price")?.textContent.toLowerCase() || "";
            const productId = card.getAttribute("data-product-id") || "";
            const productType = card.getAttribute("data-product-type")?.toLowerCase() || "";
            
            let productDescription = "";
            let productKeywords = "";
            
            const currentPage = window.location.pathname.split("/").pop();
            
            if (currentPage.includes("thobes") && window.thobesProducts) {
                const product = window.thobesProducts[productId];
                if (product) {
                    productDescription = product.description.toLowerCase();
                    productKeywords = `ثوب ثياب رجالية عصري كلاسيكي فاخر قطن حرير ${productName}`;
                }
            } else if (currentPage.includes("suits") && window.suitsProducts) {
                const product = window.suitsProducts[productId];
                if (product) {
                    productDescription = product.description.toLowerCase();
                    productKeywords = `بدلة بدل رجالية رسمي فاخر صوف كشمير ${productName}`;
                }
            } else if (currentPage.includes("coats") && window.coatsProducts) {
                const product = window.coatsProducts[productId];
                if (product) {
                    productDescription = product.description.toLowerCase();
                    productKeywords = `معطف جاكيت كوت سترة شتوي دافئ صوف كشمير ${productName} ${productType}`;
                }
            } else if (currentPage.includes("shawls") && window.shawlsProducts) {
                const product = window.shawlsProducts[productId];
                if (product) {
                    productDescription = product.description.toLowerCase();
                    productKeywords = `شال شيلة كشمير حرير فاخر تراثي ${productName}`;
                }
            } else if (currentPage.includes("school-uniforms") && window.uniformsProducts) {
                const product = window.uniformsProducts[productId];
                if (product) {
                    productDescription = product.description.toLowerCase();
                    productKeywords = `زي مدرسي طلاب تعليمي قطن مريح ${productName}`;
                }
            }
            
            // دمج جميع النصوص للبحث (مهم: تمت إضافة "productId" هنا)
            const allText = `${productName} ${productPrice} ${productDescription} ${productKeywords} ${productType} ${productId}`.toLowerCase();
            
            // منطق البحث الجديد: يجب أن تتطابق "كل" كلمة في البحث مع المنتج
            const isMatch = queryWords.every(word => {
                const termsToSearch = getSynonymsForWord(word); // احصل على مترادفات الكلمة الحالية
                // هل يحتوي نص المنتج على "أي" من هذه المترادفات؟
                return termsToSearch.some(term => allText.includes(term));
            });

            if (isMatch) {
                card.style.display = "block";
                card.style.animation = "fadeIn 0.3s ease-in";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        showSearchMessage(query, visibleCount);
    }
    
    // =============================
    // ===== نهاية الكود المعدل =====
    // =============================

    // وظيفة إظهار جميع المنتجات
    function showAllProducts() {
        const productCards = document.querySelectorAll(".product-card");
        productCards.forEach(card => {
            card.style.display = "block";
        });
        hideSearchMessage();
    }

    // وظيفة عرض رسالة البحث
    function showSearchMessage(query, count) {
        const existingMessage = document.querySelector(".search-message");
        if (existingMessage) {
            existingMessage.remove();
        }

        const message = document.createElement("div");
        message.className = "search-message";
        
        if (count === 0) {
            message.innerHTML = `
                <div class="no-results-message">
                    <i class="fas fa-search"></i>
                    <h3>لم يتم العثور على نتائج</h3>
                    <p>لم نجد أي منتجات تطابق البحث عن "<strong>${query}</strong>"</p>
                    <button onclick="clearSearch()" class="btn btn-primary">عرض جميع المنتجات</button>
                </div>
            `;
        } else {
            message.innerHTML = `
                <div class="search-results-message">
                    <p>تم العثور على <strong>${count}</strong> منتج يطابق البحث عن "<strong>${query}</strong>"</p>
                    <button onclick="clearSearch()" class="btn btn-secondary">عرض جميع المنتجات</button>
                </div>
            `;
        }

        const sectionTitle = document.querySelector(".section-title");
        if (sectionTitle) {
            sectionTitle.parentNode.insertBefore(message, sectionTitle.nextSibling);
        }
    }

    // وظيفة إخفاء رسالة البحث
    function hideSearchMessage() {
        const existingMessage = document.querySelector(".search-message");
        if (existingMessage) {
            existingMessage.remove();
        }
    }

    // وظيفة مسح البحث (عامة للاستخدام من HTML)
    window.clearSearch = function() {
        if (searchInput) {
            searchInput.value = "";
        }
        showAllProducts();
    };

    // معالج البحث
    function handleSearch() {
        const query = searchInput?.value.trim() || "";
        filterProducts(query);
    }

    // إضافة مستمعي الأحداث
    if (searchButton) {
        searchButton.addEventListener("click", handleSearch);
    }

    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener("input", () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(handleSearch, 300);
        });

        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                clearTimeout(searchTimeout);
                handleSearch();
            }
        });
    }
});

// تنسيقات CSS لرسائل البحث (تبقى كما هي)
const searchStyles = `
<style>
.search-message {
    margin: 20px 0;
    padding: 20px;
    border-radius: 8px;
    text-align: center;
    animation: fadeIn 0.3s ease-in;
}

.search-results-message {
    background-color: #e8f5e8;
    border: 1px solid #4caf50;
    color: #2e7d32;
}

.no-results-message {
    background-color: #fff3e0;
    border: 1px solid #ff9800;
    color: #e65100;
}

.no-results-message i {
    font-size: 2em;
    margin-bottom: 10px;
    color: var(--accent-color);
}

.no-results-message h3 {
    margin-bottom: 10px;
    color: var(--primary-color);
}

.search-message .btn {
    margin-top: 15px;
    padding: 8px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
}

.search-message .btn-primary {
    background-color: var(--accent-color);
    color: white;
}

.search-message .btn-secondary {
    background-color: var(--secondary-color);
    color: white;
}

.search-message .btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
}

.product-card {
    transition: all 0.3s ease;
}

.product-card[style*="display: none"] {
    opacity: 0;
    transform: scale(0.8);
}

@media (max-width: 768px) {
    .search-message {
        margin: 15px 0;
        padding: 15px;
    }
    
    .no-results-message i {
        font-size: 1.5em;
    }
}
</style>
`;

// إضافة التنسيقات إلى الصفحة
if (document.head && !document.querySelector("#search-styles")) {
    const styleElement = document.createElement("style");
    styleElement.id = "search-styles";
    styleElement.innerHTML = searchStyles.replace("<style>", "").replace("</style>", "");
    document.head.appendChild(styleElement);
}