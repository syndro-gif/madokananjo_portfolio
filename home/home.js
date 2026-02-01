document.addEventListener("DOMContentLoaded", () => {

	console.log("home.js 読み込まれたよ");

	/* ===== TOPへ戻る ===== */
	const toTopBtn = document.getElementById("toTop");
	if (toTopBtn) {
		toTopBtn.addEventListener("click", () => {
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		});
	}

	/* ===== スライダー ===== */
	const slides = document.querySelector(".slides");
	const slideCount = slides.children.length;
	let currentIndex = 0;

	const slideTexts = [
		{
			title: "Works",
			date: "2026/1/26",
			description: "クラウドワークスで制作したタイルの製品サンプルパンフレット"
		},
		{
			title: "Project",
			date: "2024/2/--",
			description: "卒業研究/公共空間に屋台を置く"
		},

		{
			title: "Illustration",
			date: "2023/9/--",
			description: "厚塗りのイラストが得意です。"
		}
	];

	function updateText() {
		const text = slideTexts[currentIndex];
		document.querySelector(".project-text h3").textContent = text.title;
		document.querySelector(".project-text .date").textContent = text.date;
		document.querySelector(".project-text .description").textContent = text.description;
	}

	function updateSlide() {
		slides.style.transform = `translateX(-${currentIndex * 100}%)`;
		updateText();
	}

	function nextSlide() {
		currentIndex = (currentIndex + 1) % slideCount;
		updateSlide();
		startAutoPlay();
	}

	function prevSlide() {
		currentIndex = (currentIndex - 1 + slideCount) % slideCount;
		updateSlide();
		startAutoPlay();
	}

	document.querySelector(".arrow.right")
		.addEventListener("click", nextSlide);

	document.querySelector(".arrow.left")
		.addEventListener("click", prevSlide);

	/* ===== 自動再生 ===== */
	let autoPlayTimer = null;
	const AUTO_PLAY_INTERVAL = 3000;

	function startAutoPlay() {
		stopAutoPlay();
		autoPlayTimer = setInterval(nextSlide, AUTO_PLAY_INTERVAL);
	}

	function stopAutoPlay() {
		if (autoPlayTimer) {
			clearInterval(autoPlayTimer);
			autoPlayTimer = null;
		}
	}

	// 初期表示
	updateSlide();
	startAutoPlay();

});
