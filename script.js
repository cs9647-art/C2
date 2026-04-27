document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memo-input');
    const addBtn = document.getElementById('add-btn');
    const memoList = document.getElementById('memo-list');

    // Load memos from local storage
    let memos = JSON.parse(localStorage.getItem('memos')) || [];

    const renderMemos = () => {
        memoList.innerHTML = '';
        memos.forEach((memo, index) => {
            const li = document.createElement('li');
            
            const textDiv = document.createElement('div');
            textDiv.className = 'memo-text';
            textDiv.textContent = memo;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
            deleteBtn.onclick = () => deleteMemo(index);

            li.appendChild(textDiv);
            li.appendChild(deleteBtn);
            memoList.appendChild(li);
        });
    };

    const addMemo = () => {
        const text = memoInput.value.trim();
        if (text !== '') {
            memos.unshift(text); // Add to the beginning
            localStorage.setItem('memos', JSON.stringify(memos));
            memoInput.value = '';
            renderMemos();
        }
    };

    const deleteMemo = (index) => {
        memos.splice(index, 1);
        localStorage.setItem('memos', JSON.stringify(memos));
        renderMemos();
    };

    addBtn.addEventListener('click', addMemo);

    memoInput.addEventListener('keydown', (e) => {
        // Allow Shift+Enter for new line, Enter for submit
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            addMemo();
        }
    });

    renderMemos();
});
