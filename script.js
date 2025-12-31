const searchInput = document.getElementById('search');
const jobList = document.getElementById('job-list');
const jobs = jobList.getElementsByTagName('li');

searchInput.addEventListener('keyup', () => {
    const filter = searchInput.value.toLowerCase();
    for (let job of jobs) {
        if (job.textContent.toLowerCase().includes(filter)) {
            job.style.display = '';
        } else {
            job.style.display = 'none';
        }
    }
});
