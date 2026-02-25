let interviewList = [];
let rejectedList = [];
let currentStatus = 'all'

let total = document.getElementById('total');
let interviewCount = document.getElementById('interviewCount');
let rejectedCount = document.getElementById('rejectedCount');

const allcardsSection = document.getElementById('allcards');
const mainContainer = document.querySelector('main');
const filterSection = document.getElementById('filtered-section');
const allCards = document.getElementById('allcards')



function calculateCount() {
    total.innerText = allcardsSection.children.length
    interviewCount.innerText = interviewList.length
    rejectedCount.innerText = rejectedList.length
    allCards.length = allcardsSection.children.length;
}
calculateCount()

//toggle
function toggleStyle(id) {

    const allBtn = document.getElementById("all-filter-btn");
    const interviewBtn = document.getElementById("interview-filter-btn");
    const rejectedBtn = document.getElementById("rejected-filter-btn");

    //  button reset
    allBtn.classList.remove("bg-[#3B82F6]", "text-white");
    interviewBtn.classList.remove("bg-[#3B82F6]", "text-white");
    rejectedBtn.classList.remove("bg-[#3B82F6]", "text-white");

    // console.log(id);


    // selected button active
    const selected = document.getElementById(id)
    currentStatus = id

    selected.classList.add("bg-[#3B82F6]", "text-white");

    if (id == 'interview-filter-btn') {
        allcardsSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        if (interviewList.length <= 0) {
            document.getElementById("no-job-section").classList.remove("hidden");
        }
        renderInterview();
    } else if (id == 'all-filter-btn') {
        allcardsSection.classList.remove('hidden');
        filterSection.classList.add('hidden')
        if (allcardsSection.children.length >= 1) {
            document.getElementById("no-job-section").classList.add("hidden");
        }
    } else if (id == 'rejected-filter-btn') {
        allcardsSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        if (rejectedList.length <= 0) {
            document.getElementById("no-job-section").classList.remove("hidden");
        }
        renderReject();
    }



    // console.log(clickedBtn);
}

mainContainer.addEventListener('click', function (event) {
    // console.log(event.target.parentNode.parentNode)

    // console.log(event.target.classList.contains('interview-btn'))

    if (event.target.classList.contains('interview-btn')) {
        const parenNode = event.target.parentNode.parentNode;

        const mobile = parenNode.querySelector('.mobile').innerText
        const react = parenNode.querySelector('.react').innerText
        const remote = parenNode.querySelector('.remote').innerText
        const appliedBtn = parenNode.querySelector('.appliedBtn').innerText
        const build = parenNode.querySelector('.build').innerText
        // console.log( mobile ,react, remote, appliedBtn, build , img )

        parenNode.querySelector('.appliedBtn').innerHTML = 'Interview'

        const cardInfo = {
            mobile,
            react,
            remote,
            appliedBtn: 'Interview',
            build,
        }
        const mobileExist = interviewList.find(item => item.mobile == cardInfo.mobile);


        if (!mobileExist) {
            interviewList.push(cardInfo)
        }
        rejectedList = rejectedList.filter(item => item.mobile != cardInfo.mobile);



        if (currentStatus == 'rejected-filter-btn') {
            renderReject();
        }

        calculateCount();

    } else if (event.target.classList.contains('rejected-btn')) {
        const parenNode = event.target.parentNode.parentNode;

        const mobile = parenNode.querySelector('.mobile').innerText
        const react = parenNode.querySelector('.react').innerText
        const remote = parenNode.querySelector('.remote').innerText
        const appliedBtn = parenNode.querySelector('.appliedBtn').innerText
        const build = parenNode.querySelector('.build').innerText
        // const img = parenNode.querySelector('.img').innerText
        // console.log( mobile ,react, remote, appliedBtn, build , img)

        parenNode.querySelector('.appliedBtn').innerHTML = 'Reject'

        const cardInfo = {
            mobile,
            react,
            remote,
            appliedBtn: 'Reject',
            build,
            
        }
        const mobileExist = rejectedList.find(item => item.mobile == cardInfo.mobile);


        if (!mobileExist) {
            rejectedList.push(cardInfo)
        }
        interviewList = interviewList.filter(item => item.mobile != cardInfo.mobile)

        //-------------
        if (currentStatus == 'interview-filter-btn') {
            renderInterview();
        }

        calculateCount()
    }


})
function renderInterview() {
    filterSection.innerHTML = ''

    for (let interview of interviewList) {
        // console.log(interview);

        let div = document.createElement('div');
        div.className = 'max-w-screen-lg  mx-auto mt-8 space-y-5 '
        div.innerHTML = `
        <div class=" bg-base-200 p-6 rounded-md relative">

                <h1 class="mobile text-lg font-semibold mb-3">${interview.mobile}</h1>
                <p class="react text-[#64748B] mb-5">React Native Developer</p>
                <p class="remote text-[#64748B]">Remote • Full-time • $130,000 - $175,000</p>
                <button class="appliedBtn btn  bg-primary/10 text-black mt-5 mb-3">${interview.appliedBtn}</button>
                <p class="build text-[#323B49] mb-5 ">Build cross-platform mobile applications using React Native. Work
                    on products used by millions of users worldwide.</p>
                <div class="img"><img class="image absolute right-6 top-5" src="Trash.png" alt=""></div>
                <div class="button ">
                    <button
                        class="interview-btn btn hover:bg-green-500 hover:text-white text-green-600 border-green-500 w-30 gap-3">interview</button>
                    <button
                        class="rejected-btn btn hover:bg-red-500 hover:text-white text-red-600 border-red-500 w-30">Rejected</button>
                </div>
            </div>`

        filterSection.appendChild(div)
    }
}

function renderReject() {
    filterSection.innerHTML = ''

    for (let reject of rejectedList) {
        console.log(reject);

        let div = document.createElement('div');
        div.className = 'max-w-screen-lg  mx-auto mt-8 space-y-5 '
        div.innerHTML = `
        <div class=" bg-base-200 p-6 rounded-md relative">

                <h1 class="mobile text-lg font-semibold mb-3">${reject.mobile}</h1>
                <p class="react text-[#64748B] mb-5">React Native Developer</p>
                <p class="remote text-[#64748B]">Remote • Full-time • $130,000 - $175,000</p>
                <button class="appliedBtn btn  bg-primary/10 text-black mt-5 mb-3">${reject.appliedBtn}</button>
                <p class="build text-[#323B49] mb-5 ">Build cross-platform mobile applications using React Native. Work
                    on products used by millions of users worldwide.</p>
                <div class="img"><img class="image absolute right-6 top-5" src="Trash.png" alt=""></div>
                <div class="button ">
                    <button
                        class="interview-btn btn hover:bg-green-500 hover:text-white text-green-600 border-green-500 w-30 gap-3">interview</button>
                    <button
                        class="rejected-btn btn hover:bg-red-500 hover:text-white text-red-600 border-red-500 w-30">Rejected</button>
                </div>
            </div>`

        filterSection.appendChild(div)
    }
}
const deleteBtn = document.getElementsByClassName('deleteBtn');
//  console.log(deleteBtn)

Array.from(deleteBtn).forEach((button) => {
    button.addEventListener("click", function () {
        const card = this.closest(".relative");
        card.remove();
        let currentTotal = parseInt(total.innerText);
        if (currentTotal > 0) {
            total.innerText = currentTotal - 1;
        }
        if (allCards.children.length <= 0) {
            document.getElementById("no-job-section").classList.remove("hidden");
        }
    });
});


