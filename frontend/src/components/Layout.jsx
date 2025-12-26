import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-slate-900 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-xl font-bold justify-self-center">To Do# - Sharpen your tasks!</h1>
          <h2 className="textl-l justify-self-center">Create and manage your To Do lists.</h2>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="py-2 flex justify-center">
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/dev-Kilian"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faGithub} size="lg" />
            <span>dev-Kilian</span>
          </a>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
