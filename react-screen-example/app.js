const { useState } = React;

function Header() {
  return (
    <header className="header">
      <h1>React 화면 구성 예시</h1>
      <p>컴포넌트 분리 + 상태 관리(state) + 이벤트 처리 예제를 한 화면에 담았습니다.</p>
    </header>
  );
}

function TodoPanel() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([
    { id: 1, title: "컴포넌트 이름 읽어보기", done: false },
    { id: 2, title: "State가 어디서 바뀌는지 찾기", done: false },
    { id: 3, title: "완료 토글 클릭해보기", done: true },
  ]);

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const nextTodo = {
      id: Date.now(),
      title: trimmed,
      done: false,
    };

    setTodos((prev) => [nextTodo, ...prev]);
    setText("");
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const removeDone = () => {
    setTodos((prev) => prev.filter((todo) => !todo.done));
  };

  const doneCount = todos.filter((todo) => todo.done).length;

  return (
    <section className="panel">
      <h2>1) 할 일 입력 패널</h2>
      <div className="input-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="예: 로그인 UI 카드 만들기"
        />
        <button className="btn-primary" onClick={addTodo}>추가</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={`todo-item ${todo.done ? "done" : ""}`}>
            <span onClick={() => toggleTodo(todo.id)}>
              {todo.done ? "✅" : "⬜"} {todo.title}
            </span>
          </li>
        ))}
      </ul>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "14px" }}>
        <small>완료 {doneCount} / 전체 {todos.length}</small>
        <button className="btn-danger" onClick={removeDone}>완료 항목 지우기</button>
      </div>
    </section>
  );
}

function GuideCard() {
  return (
    <aside className="card">
      <span className="badge">초보 가이드</span>
      <h2 style={{ margin: 0 }}>2) 화면을 분리해서 생각하기</h2>
      <p className="help">React에서는 화면을 작은 블록(컴포넌트)으로 나눠서 만들면 수정이 쉬워집니다.</p>
      <div className="tip">
        <strong>이 예시에서 분리된 컴포넌트</strong>
        <ul>
          <li>Header: 페이지 제목 영역</li>
          <li>TodoPanel: 입력 + 목록 + 버튼</li>
          <li>GuideCard: 설명 카드</li>
        </ul>
      </div>
      <p className="help">다음 단계: 이 화면을 Vite 프로젝트로 옮겨서 파일별로 컴포넌트를 분리해보세요.</p>
    </aside>
  );
}

function App() {
  return (
    <main className="page">
      <Header />
      <div className="layout">
        <TodoPanel />
        <GuideCard />
      </div>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
