import { Layout } from './components/Layout';

export function App() {
  return (
    <Layout>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Welcome to LLM Chat Portal</h1>
        <p className="text-muted-foreground">
          Click "New Chat" in the sidebar to start a conversation.
        </p>
      </div>
    </Layout>
  );
}

export default App;