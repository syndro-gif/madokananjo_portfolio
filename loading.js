const progressCircle = document.querySelector('.ring-progress');
const dot = document.querySelector('.ring-dot');
const percentText = document.getElementById('percent');

const RADIUS = 140;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

progressCircle.style.strokeDasharray = CIRCUMFERENCE;
progressCircle.style.strokeDashoffset = CIRCUMFERENCE;

let progress = 0;

const timer = setInterval(() => {
	progress++;

	// % 表示
	percentText.textContent = progress + '%';

	// 円の進捗
	const offset = CIRCUMFERENCE * (1 - progress / 100);
	progressCircle.style.strokeDashoffset = offset;

	// dot 回転（90度スタート → 時計回り → 90度に戻る）
	const angle = 90 + progress * 3.6;
	dot.style.transform = `rotate(${angle}deg)`;

	if (progress === 100) {
		percentText.classList.add("is-complete");

		clearInterval(timer);

		setTimeout(() => {
			window.location.href = "home/home.html";

		}, 300);;
	}
}, 30);
