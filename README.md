# CursusNetTwo (Front-End)

## Description
- Online Course Management Cursus

## Guidelines

### For local test (Front-End set up):
- Clone this project from this repository.
- Cd to the src dir.
- Run npm i.
- Run npm run dev.
### Note (For setting up local Back-End):
- Run Back-End project with https.
- Replace /dbUtils/axios.ts & axiosAuth.ts base URL with "https://localhost:7168/api" in Front-End project.
- Run the Front-End base on the guidelines above.

### For production test:
- Go to this link: https://curcus-fe-auepaha2e2hqeuax.eastasia-01.azurewebsites.net
- Test the website.

### File Layout (Tree)
    src
    ├───app
    │   ├───(Admin)
    │   │   ├───admin-dashboard
    │   │   ├───admin-payoutlist
    │   │   └───admin-transaction
    │   ├───(Auth)
    │   │   ├───login
    │   │   ├───resend-email
    │   │   ├───signup
    │   │   └───verify-account
    │   │       └───[token]
    │   ├───(Instructor)
    │   │   ├───instructor-dashboard
    │   │   ├───instructor-payout
    │   │   ├───instructor-profile
    │   │   └───instructor-wallet
    │   └───(User)
    │       ├───(payment)
    │       │   ├───fail
    │       │   └───success
    │       ├───bookmarks
    │       ├───courses
    │       │   ├───category
    │       │   │   └───[categoryname]
    │       │   └───[courseId]
    │       ├───profile
    │       ├───term
    │       └───tracked-orders
    │           └───[orderId]
    ├───components
    │   ├───basics
    │   ├───homepage
    │   └───ui
    ├───dbUtils
    │   ├───adminAPIs
    │   ├───instructorAPIs
    │   └───userAPIs
    ├───lib
    └───types
