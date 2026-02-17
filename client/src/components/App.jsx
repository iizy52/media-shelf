import { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { useItems } from '../hooks/useItems.js';
import LoginForm from './LoginForm.jsx';
import Header from './Header.jsx';
import TabNav from './TabNav.jsx';
import SortControls from './SortControls.jsx';
import ItemList from './ItemList.jsx';
import ItemForm from './ItemForm.jsx';

function MainContent({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('books');
  const [sortConfig, setSortConfig] = useState({ field: 'created_at', order: 'desc' });
  const [formState, setFormState] = useState(null); // null=closed, {}=new, {id,...}=edit

  const { items, loading, error, createItem, updateItem, deleteItem } = useItems(activeTab, sortConfig);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSortConfig({ field: 'created_at', order: 'desc' });
  };

  const handleEdit = (item) => {
    setFormState(item);
  };

  const handleDelete = async (item) => {
    const label = activeTab === 'books' ? '本' : '映画';
    if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
    try {
      await deleteItem(item.id);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSave = async (data) => {
    if (formState?.id) {
      await updateItem(formState.id, data);
    } else {
      await createItem(data);
    }
  };

  const typeLabel = activeTab === 'books' ? '本' : '映画';

  return (
    <>
      <Header username={user.username} onLogout={onLogout} />
      <div className="container">
        <TabNav activeTab={activeTab} onTabChange={handleTabChange} />

        <div className="toolbar">
          <button className="btn btn-primary" onClick={() => setFormState({})}>
            + {typeLabel}を追加
          </button>
          <SortControls type={activeTab} sortConfig={sortConfig} onSortChange={setSortConfig} />
        </div>

        {error && <div className="error-message">{error}</div>}

        <ItemList
          items={items}
          type={activeTab}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {formState !== null && (
          <ItemForm
            type={activeTab}
            item={formState.id ? formState : null}
            onSave={handleSave}
            onClose={() => setFormState(null)}
          />
        )}
      </div>
    </>
  );
}

export default function App() {
  const { user, error, loading, handleAuth, logout, setError } = useAuth();

  if (!user) {
    return <LoginForm onAuth={handleAuth} error={error} loading={loading} onClearError={() => setError('')} />;
  }

  return <MainContent user={user} onLogout={logout} />;
}
