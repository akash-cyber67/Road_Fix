function getData(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (e) {
    return fallback;
  }
}

function setData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Could not save data:", e);
  }
}

// Shows a message box at the top of a form (success or error)
function showMessage(form, text, type) {
  let box = form.querySelector(".form-message");
  if (!box) {
    box = document.createElement("div");
    box.className = "form-message";
    box.style.cssText =
      "padding:12px 14px;margin-bottom:18px;border-radius:6px;font-weight:bold;line-height:1.4;";
    form.prepend(box);
  }
  const success = type === "success";
  box.style.background = success ? "#d1fae5" : "#fee2e2";
  box.style.color = success ? "#065f46" : "#991b1b";
  box.style.border = "1px solid " + (success ? "#10b981" : "#ef4444");
  box.textContent = text;
}

function clearMessage(form) {
  const box = form.querySelector(".form-message");
  if (box) box.remove();
}

/* ---------- Highlight the current page in the nav ---------- */
(function highlightActiveNav() {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(function (link) {
    if (link.getAttribute("href") === current && !link.querySelector("button")) {
      link.style.background = "#374151";
      link.style.color = "#fbbf24";
    }
  });
})();

/* ---------- Seed one demo report so Track can be tested ---------- */
(function seedDemoReport() {
  const reports = getData("roadfixReports", {});
  if (!reports["RF-1043"]) {
    reports["RF-1043"] = {
      id: "RF-1043",
      name: "Demo User",
      type: "Pothole",
      address: "Main Street, near City Park",
      description: "Large pothole in the middle of the road.",
      status: "Under Review",
      date: new Date().toLocaleDateString()
    };
    setData("roadfixReports", reports);
  }
})();

/* =========================================================
   SIGNUP PAGE  (has #gender)
   ========================================================= */
(function signupPage() {
  const gender = document.getElementById("gender");
  if (!gender) return;

  const form = gender.closest("form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearMessage(form);

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;

    if (name.length < 2) {
      return showMessage(form, "Please enter your full name.", "error");
    }
    if (password.length < 8) {
      return showMessage(form, "Password must be at least 8 characters.", "error");
    }
    if (!/^\d{10}$/.test(phone)) {
      return showMessage(form, "Phone number must be exactly 10 digits.", "error");
    }
    if (new Date(dob) > new Date()) {
      return showMessage(form, "Date of birth cannot be in the future.", "error");
    }

    const users = getData("roadfixUsers", {});
    if (users[email]) {
      return showMessage(form, "An account with this email already exists.", "error");
    }

    users[email] = {
      name: name,
      email: email,
      password: password, // demo only - never store plain passwords in a real app
      gender: gender.value,
      phone: phone,
      dob: dob
    };
    setData("roadfixUsers", users);

    showMessage(form, "Signup successful! Redirecting to login...", "success");
    form.reset();
    setTimeout(function () {
      window.location.href = "login.html";
    }, 1500);
  });
})();

/* =========================================================
   LOGIN PAGE  (has #password but no #gender, #type or #report)
   ========================================================= */
(function loginPage() {
  const password = document.getElementById("password");
  if (!password || document.getElementById("gender")) return;

  const form = password.closest("form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearMessage(form);

    const email = document.getElementById("email").value.trim().toLowerCase();
    const pass = password.value;

    if (!pass) {
      return showMessage(form, "Please enter your password.", "error");
    }

    const users = getData("roadfixUsers", {});
    const user = users[email];

    if (!user || user.password !== pass) {
      return showMessage(form, "Incorrect email or password.", "error");
    }

    setData("roadfixCurrentUser", { name: user.name, email: user.email });
    showMessage(form, "Welcome back, " + user.name + "! Redirecting...", "success");
    setTimeout(function () {
      window.location.href = "report.html";
    }, 1200);
  });
})();

/* =========================================================
   REPORT PAGE  (has #type and #address)
   ========================================================= */
(function reportPage() {
  const type = document.getElementById("type");
  const address = document.getElementById("address");
  if (!type || !address) return;

  const form = type.closest("form");

  // Pre-fill name if the user is logged in
  const currentUser = getData("roadfixCurrentUser", null);
  if (currentUser) {
    document.getElementById("name").value = currentUser.name;
  }

  // Live character counter for the description
  const description = document.getElementById("Description");
  const counter = document.createElement("small");
  counter.style.cssText = "display:block;margin:-12px 0 16px;color:#6b7280;text-align:right;";
  counter.textContent = "0 / 200";
  description.insertAdjacentElement("afterend", counter);
  description.addEventListener("input", function () {
    counter.textContent = description.value.length + " / 200";
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearMessage(form);

    if (!type.value) {
      return showMessage(form, "Please choose the type of problem.", "error");
    }
    if (address.value.trim().length < 3) {
      return showMessage(form, "Please enter a road location.", "error");
    }

    const fileInput = document.getElementById("file");
    const file = fileInput.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      return showMessage(form, "Photo must be smaller than 5 MB.", "error");
    }

    // Create a unique report ID like RF-1044
    let counterValue = getData("roadfixCounter", 1043) + 1;
    setData("roadfixCounter", counterValue);
    const id = "RF-" + counterValue;

    const reports = getData("roadfixReports", {});
    reports[id] = {
      id: id,
      name: document.getElementById("name").value.trim(),
      type: type.value,
      address: address.value.trim(),
      description: description.value.trim(),
      photo: file ? file.name : "No photo",
      status: "Submitted",
      date: new Date().toLocaleDateString()
    };
    setData("roadfixReports", reports);

    showMessage(
      form,
      "Report submitted! Your Report ID is " + id + ". Save it to track your report.",
      "success"
    );
    form.reset();
    counter.textContent = "0 / 200";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

/* =========================================================
   TRACK PAGE  (has #report input)
   ========================================================= */
(function trackPage() {
  const input = document.getElementById("report");
  if (!input) return;

  const form = input.closest("form");
  const steps = document.querySelectorAll("section > ol > li");
  const stages = ["Submitted", "Under Review", "Repair Planned", "Resolved"];

  function highlightStep(status) {
    const index = stages.indexOf(status);
    steps.forEach(function (li, i) {
      const done = i <= index;
      li.style.opacity = done ? "1" : "0.45";
      li.style.borderLeftColor = i === index ? "#10b981" : "#fbbf24";
    });
  }

  // Dim all steps until a report is searched
  highlightStep("");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearMessage(form);

    const id = input.value.trim().toUpperCase();
    if (!/^RF-\d+$/.test(id)) {
      highlightStep("");
      return showMessage(form, "Invalid format. Example: RF-1043", "error");
    }

    const reports = getData("roadfixReports", {});
    const report = reports[id];

    if (!report) {
      highlightStep("");
      return showMessage(form, "No report found with ID " + id + ".", "error");
    }

    highlightStep(report.status);
    showMessage(
      form,
      id + " (" + report.type + " at " + report.address + ") — Status: " +
        report.status + " | Reported on " + report.date,
      "success"
    );
  });
})();