import React, { useState } from "react";
import "./App.css";

const initialStaff = [
  {
    id: 1,
    firstName: "Alice",
    lastName: "Nguyen",
    position: "Agent",
    branchNo: "B001",
    dob: "1990-06-15",
    salary: 65000,
    phoneHome: "416-555-1010",
    phoneMobile: "647-555-2020",
    email: "alice.nguyen@dreamhome.com",
  },
  {
    id: 2,
    firstName: "Brian",
    lastName: "Singh",
    position: "Manager",
    branchNo: "B002",
    dob: "1985-02-20",
    salary: 85000,
    phoneHome: "905-555-3030",
    phoneMobile: "416-555-4040",
    email: "brian.singh@dreamhome.com",
  },
];

const initialBranches = [
  {
    branchNo: "B001",
    street: "10 Maple Avenue",
    city: "Toronto",
    postcode: "M1A 1A1",
    phone: "416-555-1111",
    manager: "Brian Singh",
  },
  {
    branchNo: "B002",
    street: "25 Oak Street",
    city: "Scarborough",
    postcode: "M2B 2B2",
    phone: "416-555-2222",
    manager: "Alice Nguyen",
  },
  {
    branchNo: "B004",
    street: "99 King Road",
    city: "London",
    postcode: "N6A 3K7",
    phone: "519-555-4444",
    manager: "Charles Ray",
  },
];

const initialClients = [
  {
    id: 1,
    firstName: "Derek",
    lastName: "Cruz",
    email: "derek@example.com",
    phoneMobile: "647-555-5050",
    preferredBranchNo: "B001",
  },
  {
    id: 2,
    firstName: "Sofia",
    lastName: "Lopez",
    email: "sofia@example.com",
    phoneMobile: "416-555-6060",
    preferredBranchNo: "B002",
  },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [activeSection, setActiveSection] = useState("home"); 
  const [staffView, setStaffView] = useState("hire"); 
  const [branchView, setBranchView] = useState("identify"); 
  const [clientView, setClientView] = useState("register"); 

  const [staffList, setStaffList] = useState(initialStaff);
  const [branches, setBranches] = useState(initialBranches);
  const [clients, setClients] = useState(initialClients);

  const handleLogout = () => {
  setIsLoggedIn(false);
  setLoginEmail("");
  setLoginPassword("");
  setActiveSection("home");
};

  // STAFF HIRE FORM
  const [staffForm, setStaffForm] = useState({
    firstName: "",
    lastName: "",
    position: "",
    branchNo: "",
    dob: "",
    salary: "",
    phoneHome: "",
    phoneMobile: "",
    email: "",
  });

  // BRANCH IDENTIFY FORM
  const [branchNoLookup, setBranchNoLookup] = useState("");
  const [foundBranch, setFoundBranch] = useState(null);

  // New Branch form
  const [newBranchForm, setNewBranchForm] = useState({
  branchNo: "",
  street: "",
  city: "",
  postcode: "",
  phone: "",
  manager: "",
});

  // CLIENT REGISTER FORM
  const [clientForm, setClientForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneMobile: "",
    preferredBranchNo: "",
  });


  // Generic helpers
  const handleStaffFormChange = (e) => {
    const { name, value } = e.target;
    setStaffForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleClientFormChange = (e) => {
    const { name, value } = e.target;
    setClientForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetStaffForm = () => {
    setStaffForm({
      firstName: "",
      lastName: "",
      position: "",
      branchNo: "",
      dob: "",
      salary: "",
      phoneHome: "",
      phoneMobile: "",
      email: "",
    });
  };

  const resetClientForm = () => {
    setClientForm({
      firstName: "",
      lastName: "",
      email: "",
      phoneMobile: "",
      preferredBranchNo: "",
    });
  };

  // Hire New Staff
  const handleHireStaff = (e) => {
    e.preventDefault();
    if (!staffForm.firstName || !staffForm.lastName) {
      alert("Please enter at least First Name and Last Name.");
      return;
    }
    const newStaff = {
      id: Date.now(),
      ...staffForm,
      salary: Number(staffForm.salary) || 0,
    };
    setStaffList((prev) => [...prev, newStaff]);
    alert("New staff hired successfully!");
    resetStaffForm();
  };

  const handleCancelStaff = (e) => {
    e.preventDefault();
    resetStaffForm();
  };

  // Staff Update
  const updateStaffField = (id, field, value) => {
    setStaffList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  // Identify Branch
  const handleFindBranch = (e) => {
    e.preventDefault();
    const branch = branches.find(
      (b) => b.branchNo.toUpperCase() === branchNoLookup.toUpperCase()
    );
    setFoundBranch(branch || null);
  };

  // Branch Update
  const updateBranchField = (branchNo, field, value) => {
    if (field === "branchNo") return; // Do not allow editing BranchNo
    setBranches((prev) =>
      prev.map((b) =>
        b.branchNo === branchNo ? { ...b, [field]: value } : b
      )
    );
  };

  // Save Branch Changes
  const saveBranchChanges = () => {
    // Place to call the backend and COMMIT changes.
    console.log("Updated branches:", branches);
    alert(
      "Branch changes saved (in real app this would update DH_BRANCH table with COMMIT)."
    );
  };

  // Add-branch form change handler
const handleNewBranchChange = (e) => {
  const { name, value } = e.target;
  setNewBranchForm((prev) => ({ ...prev, [name]: value }));
};

// Add a new branch from the manage section
const handleAddBranch = (e) => {
  e.preventDefault();

  if (!newBranchForm.branchNo) {
    alert("Please enter a Branch No. for the new branch.");
    return;
  }

  // prevent duplicates
  const exists = branches.some(
    (b) => b.branchNo.toUpperCase() === newBranchForm.branchNo.toUpperCase()
  );
  if (exists) {
    alert(`Branch ${newBranchForm.branchNo} already exists.`);
    return;
  }

  setBranches((prev) => [...prev, newBranchForm]);

  alert("New branch added!");

  // reset mini-form
  setNewBranchForm({
    branchNo: "",
    street: "",
    city: "",
    postcode: "",
    phone: "",
    manager: "",
  });
};


  // Client Reigster
  const handleRegisterClient = (e) => {
    e.preventDefault();
    if (!clientForm.firstName || !clientForm.lastName) {
      alert("Please enter at least First Name and Last Name.");
      return;
    }
    const newClient = {
      id: Date.now(),
      ...clientForm,
    };
    setClients((prev) => [...prev, newClient]);
    alert("Client registered successfully!");
    resetClientForm();
  };

  const handleCancelClient = (e) => {
    e.preventDefault();
    resetClientForm();
  };

  // CLient Update
  const updateClientField = (id, field, value) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const saveClientChanges = () => {
    console.log("Updated clients:", clients);
    alert(
      "Client changes saved (in real app this would update DH_CLIENT table with COMMIT)."
    );
  };
const saveStaffChanges = () => {
  console.log("Updated staff list:", staffList);
  alert(
    "Staff changes saved (in a real app this would update DH_STAFF with COMMIT)."
  );
};

 // Login authentication
  const handleLogin = (e) => {
  e.preventDefault();

  if (!loginEmail || !loginPassword) {
    alert("Please enter email and password.");
    return;
  }

  // Account Login Creds
  if (
    loginEmail === "admin@example.com" &&
    loginPassword === "admin"
  ) {
    setIsLoggedIn(true);
  } else {
    alert("Invalid login. Try admin@example.com / admin");
  }
};

 // Render helpers

 // Home
  const renderHome = () => (
    <div className="home-hero-card">
      <div className="home-text">
        <h1>Dream Home Real Estate</h1>
        <p>
          Manage staff, branches, and clients in a clean, modern dashboard.
          Designed for speed, clarity, and daily use in a real estate office.
        </p>
        
      </div>
      <div className="home-visual">
        <div className="large-card">
          <div className="pill">Smart Management</div>
          <h2>Dream Home Dashboard</h2>
          <p>
            Hire staff, update branch addresses, and keep client records fresh
            with a few clicks.
          </p>
          <ul>
            <li>🧑‍💼 Staff hiring & salary updates</li>
            <li>🏢 Branch address lookup & edit</li>
            <li>👨‍👩‍👧‍👦 Client onboarding & updates</li>
          </ul>
        </div>
      </div>
    </div>
  );

// Staff
  const renderStaffSection = () => (
    <div className="section-card">
      <div className="section-header">
        <h2>Staff</h2>
        <div className="subnav">
          <button
            className={
              staffView === "hire" ? "subnav-btn active" : "subnav-btn"
            }
            onClick={() => setStaffView("hire")}
          >
            Hire Staff
          </button>
          <button
            className={
              staffView === "manage" ? "subnav-btn active" : "subnav-btn"
            }
            onClick={() => setStaffView("manage")}
          >
            List & Update Staff
          </button>
        </div>
      </div>

      {staffView === "hire" && (
        <form className="form-grid staff-form-grid" onSubmit={handleHireStaff}>
          <div className="form-row">
            <label>First Name</label>
            <input
              name="firstName"
              value={staffForm.firstName}
              onChange={handleStaffFormChange}
              required
            />
          </div>
          <div className="form-row">
            <label>Last Name</label>
            <input
              name="lastName"
              value={staffForm.lastName}
              onChange={handleStaffFormChange}
              required
            />
          </div>
          <div className="form-row">
            <label>Position</label>
            <input
              name="position"
              value={staffForm.position}
              onChange={handleStaffFormChange}
            />
          </div>
          <div className="form-row">
            <label>Branch No.</label>
            <input
              name="branchNo"
              value={staffForm.branchNo}
              onChange={handleStaffFormChange}
              placeholder="e.g. B001"
            />
          </div>
          <div className="form-row">
            <label>DOB</label>
            <input
              type="date"
              name="dob"
              value={staffForm.dob}
              onChange={handleStaffFormChange}
            />
          </div>
          <div className="form-row">
            <label>Salary</label>
            <input
              type="number"
              name="salary"
              value={staffForm.salary}
              onChange={handleStaffFormChange}
              placeholder="e.g. 65000"
            />
          </div>
          <div className="form-row">
            <label>Phone (Home)</label>
            <input
              name="phoneHome"
              value={staffForm.phoneHome}
              onChange={handleStaffFormChange}
            />
          </div>
          <div className="form-row">
            <label>Phone (Mobile)</label>
            <input
              name="phoneMobile"
              value={staffForm.phoneMobile}
              onChange={handleStaffFormChange}
            />
          </div>
          <div className="form-row full">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={staffForm.email}
              onChange={handleStaffFormChange}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary">
              Hire
            </button>
            <button className="btn ghost" onClick={handleCancelStaff}>
              Cancel
            </button>
          </div>
        </form>
      )}
        
      {staffView === "manage" && (
        <div className="staff-manage-form">
          <h3>Staff List</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>First</th>
                  <th>Last</th>
                  <th>Position</th>
                  <th>BranchNo</th>
                  <th>DOB</th>
                  <th>Salary (editable)</th>
                  <th>Phone (Home)</th>
                  <th>Phone (Mobile)</th>
                  <th>Email (editable)</th>
                </tr>
              </thead>
              <tbody>
                {staffList.map((s) => (
                  <tr key={s.id}>
                    <td>{s.firstName}</td>
                    <td>{s.lastName}</td>
                    <td>{s.position}</td>
                    <td>{s.branchNo}</td>
                    <td>{s.dob}</td>
                    <td>
                      <input
                        type="number"
                        value={s.salary}
                        onChange={(e) =>
                          updateStaffField(s.id, "salary", Number(e.target.value))
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={s.phoneHome}
                        onChange={(e) =>
                          updateStaffField(s.id, "phoneHome", e.target.value)
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={s.phoneMobile}
                        onChange={(e) =>
                          updateStaffField(s.id, "phoneMobile", e.target.value)
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="email"
                        value={s.email}
                        onChange={(e) =>
                          updateStaffField(s.id, "email", e.target.value)
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="hint">
            Only <strong>Salary</strong>, <strong>Phone</strong>, and{" "}
            <strong>Email</strong> are editable for staff.
          </p>
           <button className="btn primary" onClick={saveStaffChanges}>
      Save Staff Changes
    </button>
        </div>
      )}
    </div>
  );

// Branch
const renderBranchSection = () => (
  <div className="section-card">
    <div className="section-header">
      <h2>Branch</h2>
      <div className="subnav">
        <button
          className={
            branchView === "identify" ? "subnav-btn active" : "subnav-btn"
          }
          onClick={() => setBranchView("identify")}
        >
          Identify Branch Address
        </button>
        <button
          className={
            branchView === "manage" ? "subnav-btn active" : "subnav-btn"
          }
          onClick={() => setBranchView("manage")}
        >
          List & Update Branches
        </button>
      </div>
    </div>

    {branchView === "identify" && (
      <div className="identify-branch">
        <form
          className="form-inline branch-identify-form"
          onSubmit={handleFindBranch}
        >
          <label>Enter Branch No.</label>
          <input
            value={branchNoLookup}
            onChange={(e) => setBranchNoLookup(e.target.value)}
            placeholder="e.g. B002"
          />
          <button type="submit" className="btn primary">
            Find Address
          </button>
        </form>

        {foundBranch && (
          <div className="result-card">
            <h3>Branch {foundBranch.branchNo}</h3>
            <p>
              <strong>Street + City:</strong>{" "}
              {foundBranch.street}, {foundBranch.city}
            </p>
            <p>
              <strong>Postcode:</strong> {foundBranch.postcode}
            </p>
            <p>
              <strong>Phone:</strong> {foundBranch.phone}
            </p>
            <p>
              <strong>Manager:</strong> {foundBranch.manager}
            </p>
          </div>
        )}

        {!foundBranch && branchNoLookup && (
          <p className="hint">
            No branch found for <strong>{branchNoLookup}</strong>.
          </p>
        )}
      </div>
    )}

    {branchView === "manage" && (
      <div className="branch-manage-form">
        <h3>Branch List</h3>

        {/* 🔹 Add Branch mini-form */}
        <form
          className="form-inline"
          onSubmit={handleAddBranch}
          style={{ marginBottom: "12px" }}
        >
          <input
            name="branchNo"
            placeholder="Branch No (e.g. B003)"
            value={newBranchForm.branchNo}
            onChange={handleNewBranchChange}
          />
          <input
            name="street"
            placeholder="Street"
            value={newBranchForm.street}
            onChange={handleNewBranchChange}
          />
          <input
            name="city"
            placeholder="City"
            value={newBranchForm.city}
            onChange={handleNewBranchChange}
          />
          <input
            name="postcode"
            placeholder="Postcode"
            value={newBranchForm.postcode}
            onChange={handleNewBranchChange}
          />
          <input
            name="phone"
            placeholder="Phone"
            value={newBranchForm.phone}
            onChange={handleNewBranchChange}
          />
          <input
            name="manager"
            placeholder="Manager"
            value={newBranchForm.manager}
            onChange={handleNewBranchChange}
          />

          <button type="submit" className="btn primary">
            Add Branch
          </button>
        </form>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Branch No.</th>
                <th>Street</th>
                <th>City</th>
                <th>Postcode</th>
                <th>Phone</th>
                <th>Manager</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((b) => (
                <tr key={b.branchNo}>
                  <td>
                    <input value={b.branchNo} disabled />
                  </td>
                  <td>
                    <input
                      value={b.street}
                      onChange={(e) =>
                        updateBranchField(b.branchNo, "street", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      value={b.city}
                      onChange={(e) =>
                        updateBranchField(b.branchNo, "city", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      value={b.postcode}
                      onChange={(e) =>
                        updateBranchField(
                          b.branchNo,
                          "postcode",
                          e.target.value
                        )
                      }
                    />
                  </td>
                  <td>
                    <input
                      value={b.phone}
                      onChange={(e) =>
                        updateBranchField(b.branchNo, "phone", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      value={b.manager}
                      onChange={(e) =>
                        updateBranchField(
                          b.branchNo,
                          "manager",
                          e.target.value
                        )
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <br />
        <button className="btn primary" onClick={saveBranchChanges}>
          Save Branch Changes
        </button>
      </div>
    )}
  </div>
);

// Client
  const renderClientSection = () => (
    <div className="section-card">
      <div className="section-header">
        <h2>Client</h2>
        <div className="subnav">
          <button
            className={
              clientView === "register" ? "subnav-btn active" : "subnav-btn"
            }
            onClick={() => setClientView("register")}
          >
            Register Client
          </button>
          <button
            className={
              clientView === "manage" ? "subnav-btn active" : "subnav-btn"
            }
            onClick={() => setClientView("manage")}
          >
            Update Clients
          </button>
        </div>
      </div>

      {clientView === "register" && (
        <form className="form-grid client-form-grid" onSubmit={handleRegisterClient}>
          <div className="form-row">
            <label>First Name</label>
            <input
              name="firstName"
              value={clientForm.firstName}
              onChange={handleClientFormChange}
              required
            />
          </div>
          <div className="form-row">
            <label>Last Name</label>
            <input
              name="lastName"
              value={clientForm.lastName}
              onChange={handleClientFormChange}
              required
            />
          </div>
          <div className="form-row client-email-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={clientForm.email}
              onChange={handleClientFormChange}
            />
          </div>
          <div className="form-row">
            <label>Phone (Mobile)</label>
            <input
              name="phoneMobile"
              value={clientForm.phoneMobile}
              onChange={handleClientFormChange}
            />
          </div>
          <div className="form-row">
            <label>Preferred Branch No.</label>
            <input
              name="preferredBranchNo"
              value={clientForm.preferredBranchNo}
              onChange={handleClientFormChange}
              placeholder="e.g. B001"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary">
              Register
            </button>
            <button className="btn ghost" onClick={handleCancelClient}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {clientView === "manage" && (
        <div className="client-manage-form">
          <h3>Client List</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>First</th>
                  <th>Last</th>
                  <th>Email</th>
                  <th>Phone (Mobile)</th>
                  <th>Preferred BranchNo</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <input
                        value={c.firstName}
                        onChange={(e) =>
                          updateClientField(c.id, "firstName", e.target.value)
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={c.lastName}
                        onChange={(e) =>
                          updateClientField(c.id, "lastName", e.target.value)
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="email"
                        value={c.email}
                        onChange={(e) =>
                          updateClientField(c.id, "email", e.target.value)
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={c.phoneMobile}
                        onChange={(e) =>
                          updateClientField(
                            c.id,
                            "phoneMobile",
                            e.target.value
                          )
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={c.preferredBranchNo}
                        onChange={(e) =>
                          updateClientField(
                            c.id,
                            "preferredBranchNo",
                            e.target.value
                          )
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <br></br>
          <button className="btn primary" onClick={saveClientChanges}>
            Save Client Changes
          </button>
        </div>
      )}
    </div>
  );
// Login
  const renderLoginPage = () => (
  <div
    className="login-page"
    style={{
      minHeight: "100vh",
      width: "100%",
      backgroundImage: `url('/login-bg.jpg')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "0",
      margin: "0",
    }}
  >
    <div className="login-card">
      <h1>Dream Home Login</h1>
      <p>Please sign in to access the dashboard.</p>

      <form onSubmit={handleLogin}>
        <div className="form-row">
          <label>Email</label>
          <input
            type="email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            placeholder="admin@example.com"
          />
        </div>

        <div className="form-row">
          <label>Password</label>
          <input
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn primary" style={{ marginTop: "14px", width: "100%" }}>
          Login
        </button>
      </form>
    </div>
  </div>
);
// If logged in show components and layout
  if (!isLoggedIn) return renderLoginPage();
  return (
    <div className="app-shell">
      {/* HEADER */}
      <header className="app-header">
        <div className="logo-area">
          <div className="logo-mark">DH</div>
          <div className="logo-text">
            <span className="brand-name">Dream Home</span>
            <span className="brand-sub">Real Estate Dashboard</span>
          </div>
        </div>
        {isLoggedIn && (
          <div className="header-actions logout-area">
            <button className="btn ghost" onClick={handleLogout}>
           Sign Out
          </button>
         </div>
      )}
      </header>

      {/* MAIN LAYOUT */}
      <div className="app-main">
        {/* SIDE MENU */}
        <aside className="side-menu">
          <div className="menu-title">Application Menu</div>
          <nav>
            <button
              className={
                activeSection === "home" ? "menu-item active" : "menu-item"
              }
              onClick={() => setActiveSection("home")}
            >
              Home
            </button>
            <button
              className={
                activeSection === "staff" ? "menu-item active" : "menu-item"
              }
              onClick={() => setActiveSection("staff")}
            >
              Staff
            </button>
            <button
              className={
                activeSection === "branch" ? "menu-item active" : "menu-item"
              }
              onClick={() => setActiveSection("branch")}
            >
              Branch
            </button>
            <button
              className={
                activeSection === "client" ? "menu-item active" : "menu-item"
              }
              onClick={() => setActiveSection("client")}
            >
              Client
            </button>
          </nav>
        </aside>

        {/* CONTENT AREA */}
        <main className="content-area">
          {activeSection === "home" && renderHome()}
          {activeSection === "staff" && renderStaffSection()}
          {activeSection === "branch" && renderBranchSection()}
          {activeSection === "client" && renderClientSection()}
        </main>
      </div>

      <footer className="app-footer">
        © 2025 Dream Home Real Estate
      </footer>
    </div>
  );
}
