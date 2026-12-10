import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Solutions from './pages/Solutions';
import Approach from './pages/Approach';
import Team from './pages/Team';
import Insights from './pages/Insights';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Newsletter from './pages/Newsletter';
import Contact from './pages/Contact';
import DesignSystem from './pages/DesignSystem';
import Calculators from './pages/Calculators';
import SipCalculatorPage from './pages/calculators/SipCalculatorPage';
import LumpsumCalculatorPage from './pages/calculators/LumpsumCalculatorPage';
import StepUpSipCalculatorPage from './pages/calculators/StepUpSipCalculatorPage';
import SwpCalculatorPage from './pages/calculators/SwpCalculatorPage';
import GoalPlanningCalculatorPage from './pages/calculators/GoalPlanningCalculatorPage';
import CapitalStrategyPage from './pages/solutions/CapitalStrategyPage';
import PortfolioManagementPage from './pages/solutions/PortfolioManagementPage';
import RiskWealthArchitecturePage from './pages/solutions/RiskWealthArchitecturePage';
import ProductPage from './pages/solutions/ProductPage';
import MutualFundsPage from './pages/solutions/MutualFundsPage';
import EquityFundTypePage from './pages/solutions/EquityFundTypePage';
import PmsAifPage from './pages/solutions/PmsAifPage';
import NotFound from './pages/NotFound';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'solutions', element: <Solutions /> },
      { path: 'solutions/capital-strategy', element: <CapitalStrategyPage /> },
      { path: 'solutions/portfolio-management', element: <PortfolioManagementPage /> },
      { path: 'solutions/wealth-management', element: <RiskWealthArchitecturePage /> },
      { path: 'solutions/risk-wealth-architecture', element: <Navigate to="/solutions/wealth-management" replace /> },
      { path: 'solutions/intelligence-oversight', element: <Navigate to="/solutions/investment-advisory" replace /> },
      { path: 'solutions/mutual-funds', element: <MutualFundsPage /> },
      { path: 'solutions/mutual-funds/equity/:slug', element: <EquityFundTypePage /> },
      { path: 'mutual-funds', element: <Navigate to="/solutions/mutual-funds" replace /> },
      { path: 'solutions/pms-aif', element: <PmsAifPage /> },
      { path: 'solutions/pms', element: <Navigate to="/solutions/pms-aif" replace /> },
      { path: 'solutions/aif', element: <Navigate to="/solutions/pms-aif" replace /> },
      { path: 'solutions/equity', element: <ProductPage productId="equity" /> },
      { path: 'solutions/equity-baskets', element: <ProductPage productId="equity-baskets" /> },
      { path: 'solutions/options-baskets', element: <ProductPage productId="options-baskets" /> },
      { path: 'solutions/passive-income-strategy', element: <ProductPage productId="passive-income-strategy" /> },
      { path: 'solutions/nifty-50-hedging', element: <ProductPage productId="nifty-50-hedging" /> },
      { path: 'solutions/equity-broking', element: <Navigate to="/solutions" replace /> },
      { path: 'solutions/retail-broking', element: <Navigate to="/solutions" replace /> },
      { path: 'solutions/investment-advisory', element: <ProductPage productId="investment-advisory" /> },
      { path: 'approach', element: <Approach /> },
      { path: 'team', element: <Team /> },
      { path: 'insights', element: <Insights /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/:slug', element: <BlogPost /> },
      { path: 'newsletter', element: <Newsletter /> },
      { path: 'insights/blog', element: <Navigate to="/blog" replace /> },
      { path: 'calculators', element: <Calculators /> },
      { path: 'calculators/sip', element: <SipCalculatorPage /> },
      { path: 'calculators/lumpsum', element: <LumpsumCalculatorPage /> },
      { path: 'calculators/step-up-sip', element: <StepUpSipCalculatorPage /> },
      { path: 'calculators/swp', element: <SwpCalculatorPage /> },
      { path: 'calculators/goal-planning', element: <GoalPlanningCalculatorPage /> },
      { path: 'contact', element: <Contact /> },
      { path: 'design-system', element: <DesignSystem /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
