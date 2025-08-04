<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>مانجا رجل المنشار | Manga Site</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body>
    <!-- شريط التنقل -->
    <nav class="navbar">
        <div class="container">
            <a href="#" class="logo">
                <img src="images/logo.png" alt="Manga Site Logo">
            </a>
            <ul class="nav-links">
                <li><a href="#">الرئيسية</a></li>
                <li><a href="#">المكتبة</a></li>
                <li><a href="#">الأكثر مشاهدة</a></li>
                <li><a href="#">اتصل بنا</a></li>
            </ul>
            <div class="search-box">
                <input type="text" placeholder="ابحث عن مانجا...">
                <button><i class="fas fa-search"></i></button>
            </div>
        </div>
    </nav>

    <!-- محتوى الصفحة -->
    <main class="container">
        <!-- قسم معلومات المانجا -->
        <section class="manga-info">
            <div class="manga-cover">
                <img src="images/chainsaw-man-cover.jpg" alt="مانجا رجل المنشار">
            </div>
            <div class="manga-details">
                <h1>رجل المنشار (Chainsaw Man)</h1>
                <div class="meta-info">
                    <span><i class="fas fa-user"></i> Tatsuki Fujimoto</span>
                    <span><i class="fas fa-book"></i> شونين</span>
                    <span><i class="fas fa-star"></i> 4.9/5</span>
                    <span><i class="fas fa-calendar-alt"></i> 2018</span>
                    <span><i class="fas fa-flag"></i> منتهية</span>
                </div>
                <div class="synopsis">
                    <h2>القصة</h2>
                    <p>دنجي شاب فقير يعيش مع شيطان المنشار الحيوان الأليف "بوتشيتا". بعد مقتله خدعًا، يقوم بوتشيتا بدمج نفسه مع دنجي ليعطيه قوى شيطان المنشار. ينضم دنجي إلى منظمة صيادي الشياطين للانتقام من الذين قتلوه.</p>
                </div>
                <div class="actions">
                    <button class="btn btn-primary"><i class="fas fa-book-open"></i> اقرأ الآن</button>
                    <button class="btn btn-secondary"><i class="fas fa-bookmark"></i> أضف إلى المفضلة</button>
                </div>
            </div>
        </section>

        <!-- قسم الفصول -->
        <section class="chapters-section">
            <div class="section-header">
                <h2>فصول المانجا</h2>
                <button id="add-chapter-btn" class="btn btn-primary"><i class="fas fa-plus"></i> إضافة فصل</button>
            </div>
            
            <div class="chapters-list">
                <!-- الفصول ستضاف هنا ديناميكيًا -->
                <div class="chapter-card">
                    <img src="images/chapter1-thumb.jpg" alt="الفصل 1">
                    <div class="chapter-info">
                        <h3>الفصل 1: كلب وسلسلة منشار</h3>
                        <div class="meta">
                            <span><i class="fas fa-calendar-alt"></i> 03 ديسمبر 2018</span>
                            <span><i class="fas fa-eye"></i> 1.2M مشاهدة</span>
                        </div>
                        <a href="#" class="btn btn-read"><i class="fas fa-book-open"></i> اقرأ الآن</a>
                    </div>
                </div>
                
                <div class="chapter-card">
                    <img src="images/chapter2-thumb.jpg" alt="الفصل 2">
                    <div class="chapter-info">
                        <h3>الفصل 2: وصول ماكياما</h3>
                        <div class="meta">
                            <span><i class="fas fa-calendar-alt"></i> 10 ديسمبر 2018</span>
                            <span><i class="fas fa-eye"></i> 1.1M مشاهدة</span>
                        </div>
                        <a href="#" class="btn btn-read"><i class="fas fa-book-open"></i> اقرأ الآن</a>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- نموذج إضافة فصل -->
    <div id="add-chapter-modal" class="modal">
        <div class="modal-content">
            <span class="close-btn">&times;</span>
            <h2>إضافة فصل جديد</h2>
            <form id="add-chapter-form">
                <div class="form-group">
                    <label for="chapter-title">عنوان الفصل:</label>
                    <input type="text" id="chapter-title" required>
                </div>
                <div class="form-group">
                    <label for="chapter-date">تاريخ النشر:</label>
                    <input type="date" id="chapter-date" required>
                </div>
                <div class="form-group">
                    <label for="chapter-image">صورة الفصل:</label>
                    <input type="file" id="chapter-image" accept="image/*" required>
                </div>
                <button type="submit" class="btn btn-primary">إضافة الفصل</button>
            </form>
        </div>
    </div>

    <!-- تذييل الصفحة -->
    <footer>
        <div class="container">
            <p>&copy; 2023 موقع المانجا. جميع الحقوق محفوظة.</p>
            <div class="social-links">
                <a href="#"><i class="fab fa-facebook"></i></a>
                <a href="#"><i class="fab fa-twitter"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
                <a href="#"><i class="fab fa-discord"></i></a>
            </div>
        </div>
    </footer>

    <script src="js/script.js"></script>
</body>
</html>