document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // 「お申し付け」ボタンで追加
    addBtn.addEventListener('click', addTodo);
    
    // エンターキーで追加
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    function addTodo() {
        const text = input.value.trim();
        if (text === '') return; // 空なら何もしない

        createTodoElement(text);
        
        // 入力欄をクリアしてフォーカスを戻す
        input.value = '';
        input.focus();
    }

    function createTodoElement(text) {
        const li = document.createElement('li');
        
        // テキスト部分
        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = text;
        // テキストをクリックしても完了状態をトグル
        textSpan.addEventListener('click', () => {
            li.classList.toggle('completed');
            checkBtn.classList.toggle('checked');
        });

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'action-btns';

        // 完了(済)ボタン
        const checkBtn = document.createElement('button');
        checkBtn.className = 'check-btn';
        checkBtn.textContent = '済';
        checkBtn.addEventListener('click', () => {
            li.classList.toggle('completed');
            checkBtn.classList.toggle('checked');
        });

        // 削除(消)ボタン
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '消';
        deleteBtn.addEventListener('click', () => {
            // ふわっと消えるアニメーション
            li.style.animation = 'fadeOut 0.3s ease-in forwards';
            setTimeout(() => li.remove(), 300);
        });

        actionsDiv.appendChild(checkBtn);
        actionsDiv.appendChild(deleteBtn);

        li.appendChild(textSpan);
        li.appendChild(actionsDiv);
        
        todoList.appendChild(li);
    }
});
