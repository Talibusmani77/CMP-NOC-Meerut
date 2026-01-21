# Installing Dependencies

Due to PowerShell execution policy restrictions, please run the following command in **Command Prompt (cmd)** or **Git Bash**:

```bash
cd "C:\Users\Talib\Desktop\CMP form\cpm-form"
npm install react-router-dom recharts
```

## Alternative: Using PowerShell with Bypass

If you prefer to use PowerShell, run this command first:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then run:

```powershell
npm install react-router-dom recharts
```

After installation, start the development server:

```bash
npm run dev
```

## What These Dependencies Do

- **react-router-dom**: Enables routing and navigation between login form and dashboard
- **recharts**: Provides the bar chart visualization for zone-wise applications

## Next Steps

1. Install the dependencies using one of the methods above
2. Run `npm run dev` to start the development server
3. Open the browser and navigate to the local URL (usually http://localhost:5173)
4. Select "Municipal Commissioner" role and log in to see the dashboard
