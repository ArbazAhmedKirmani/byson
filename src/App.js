import logo from "./logo.svg";
import "./App.css";

function App() {
  return (
    <div className="__variable_e8ce0c __variable_5625f3 antialiased font-sans">
      <div className="">
        <header className="sticky top-0 z-50 w-full border-b border-primary bg-primary lg:py-3 py-1">
          <div className="container mx-auto flex items-center justify-between xl:px-0 lg:px-8 px-4">
            <a className="flex items-center gap-2" href="/">
              <span className="text-white font-heading lg:text-6xl md:text-4xl text-2xl">
                BETI
              </span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a
                className="text-white text-lg font-sans font-semibold rounded p-3 transition-all duration-300 hover:text-primary hover:bg-white"
                href="/"
              >
                Home
              </a>
              <a
                className="text-white text-lg font-sans font-semibold rounded p-3 transition-all duration-300 hover:text-primary hover:bg-white"
                href="/event"
              >
                Event
              </a>
              <a
                className="text-white text-lg font-sans font-semibold rounded p-3 transition-all duration-300 hover:text-primary hover:bg-white"
                href="/blog"
              >
                Blog
              </a>
              <a
                className="text-white text-lg font-sans font-semibold rounded p-3 transition-all duration-300 hover:text-primary hover:bg-white"
                href="/about-us"
              >
                About
              </a>
              <a
                className="text-white text-lg font-sans font-semibold rounded p-3 transition-all duration-300 hover:text-primary hover:bg-white"
                href="/contact-us"
              >
                Contact
              </a>
            </nav>
            <button className="md:hidden rounded-full p-2 text-gray-500 dark:text-gray-400">
              <svg
                className="h-6 w-6 hover:text-white"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <nav className="md:hidden transition-all duration-300 ease-in-out hidden">
            <div className="bg-primary border-t px-4 py-3">
              <a
                className="block p-2 text-white text-lg font-sans font-semibold transition-all duration-300 rounded hover:text-primary hover:bg-white"
                href="/"
              >
                Home
              </a>
              <a
                className="block p-2 text-white text-lg font-sans font-semibold transition-all duration-300 rounded hover:text-primary hover:bg-white"
                href="/event"
              >
                Event
              </a>
              <a
                className="block p-2 text-white text-lg font-sans font-semibold transition-all duration-300 rounded hover:text-primary hover:bg-white"
                href="/blog"
              >
                Blog
              </a>
              <a
                className="block p-2 text-white text-lg font-sans font-semibold transition-all duration-300 rounded hover:text-primary hover:bg-white"
                href="/post"
              >
                About
              </a>
              <a
                className="block p-2 text-white text-lg font-sans font-semibold transition-all duration-300 rounded hover:text-primary hover:bg-white"
                href="/contact-us"
              >
                Contact
              </a>
            </div>
          </nav>
        </header>
        <section className="flex bg-white md:flex-row md:h-screen flex-col-reverse items-center w-full px-1 pb-6 md:pb-12 gap-x-4">
          <div className="md:w-4/12 w-full">
            <ul className="circles opacity-60">
              <li />
              <li />
              <li />
              <li />
              <li />
              <li />
              <li />
              <li />
              <li />
            </ul>
            <h1 className="text-primary text-3xl font-bold text-center md:text-right">
              Welcome to BETI
            </h1>
            <h2 className="text-black text-1xl font-bold text-center md:text-right">
              Where Power is Collaborating
            </h2>
            <p className="text-black text-sm md:ml-20 font-semibold mt-2 text-center md:text-right">
              Join us in a dynamic community, uniting strengths to drive
              progress and shape a brighter future together.
            </p>
          </div>
          <div className="md:w-8/12 md:ml-0 w-full flex justify-center items-center">
            <div className="container">
              <div className="banner-map">
                <div className="map-wrapper">
                  <div id="svgMap">
                    <svg
                      height="100%"
                      version="1.1"
                      width="100%"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="xMinYMin"
                      viewBox="0 0 1100 678"
                    >
                      <g id="US-HI" className="defaultColor">
                        <a href="/states/HI">
                          <path
                            title="HI"
                            d="M250.64,510.99L247.509,511.16200000000003L243.10299999999998,513.794L242.44299999999998,515.73L245.404,517.904L249.444,518.984L252.539,513.13L250.637,510.99ZM233.63,520.573L236.03199999999998,518.135L232.93499999999997,518.512L233.62999999999997,520.573ZM281.413,525.372L278.918,523.05L276.676,525.602L274.31899999999996,526.6279999999999L277.21299999999997,532.184L279.376,529.997L283.11199999999997,533.0269999999999L285.54799999999994,531.2159999999999L284.97799999999995,528.6429999999999L282.4839999999999,528.4279999999999L281.4119999999999,525.3769999999998ZM294.819,533.737L293.966,536.6179999999999L298.57800000000003,536.4799999999999L302.814,537.4579999999999L305.844,535.8289999999998L306.06,535.0199999999999L300.548,533.9739999999998L300.298,534.5779999999999L294.82,533.7369999999999ZM308.656,537.957L306.846,538.891L308.077,542.901L310.924,543.1279999999999L311.84799999999996,546.555L314.80899999999997,547.886L318.42999999999995,546.86L321.43999999999994,544.673L315.11799999999994,539.623L308.66099999999994,537.9630000000001ZM301.974,544.621L304.126,543.208L302.349,540.555L300.265,540.271L299.07,541.524L300.289,542.093L300.928,544.655L301.976,544.621ZM309.947,549.048L308.398,547.7620000000001L306.964,549.687L309.947,549.048ZM346.884,571.319L343.296,567.9159999999999L343.341,566.925L340.95,566.482L340.86899999999997,563.472L333.64799999999997,558.4979999999999L330.638,557.736L326.26399999999995,555.096L323.45199999999994,555.917L325.0249999999999,559.868L320.3019999999999,566.908L322.02199999999993,569.64L323.8569999999999,574.741L324.9189999999999,582.781L328.9389999999999,585.41L331.4199999999999,581.3439999999999L335.7799999999999,578.0169999999999L341.1429999999999,576.4889999999999L345.6969999999999,573.4789999999999L346.8799999999999,571.3149999999999Z"
                            className="sm_state_HI"
                            opacity="1"
                            strokeOpacity="1"
                            strokeWidth="0.6249999999999999"
                            strokeLinejoin="round"
                            transform="matrix(1.14,0,0,1.14,0,0)"
                          />
                          <rect
                            x="339"
                            y="636.05"
                            width="17.4"
                            height="16.099999999999998"
                            r="3.2199999999999998"
                            rx="3.2199999999999998"
                            ry="3.2199999999999998"
                            opacity="1"
                            strokeOpacity="1"
                            strokeWidth="0.6249999999999999"
                            strokeLinejoin="round"
                            transform="matrix(1.14,0,0,1.14,-48.678,-90.174)"
                          />
                          <text
                            x="347.7"
                            y="644.0999999999999"
                            textAnchor="middle"
                            stroke="none"
                            strokeWidth="0"
                            transform="matrix(1.14,0,0,1.14,-48.678,-90.174)"
                          >
                            <tspan
                              dy="4.006249999999909"
                              style={{
                                WebkitTapHighlightColor: "rgba(0, 0, 0, 0)",
                              }}
                            >
                              HI
                            </tspan>
                          </text>
                        </a>
                      </g>
                      <g id="US-MI" className="defaultColor" title="Michigan">
                        <a href="/states/MI">
                          <path
                            d="M647.05,129.07L647.516,128.253L647.241,125.57L646.386,125.80399999999999L645.65,128.994L647.05,129.071ZM702.747,178.881L701.579,177.132L700.098,173.4L699.317,169.70600000000002L698.421,168.11200000000002L696.782,162.12400000000002L695.4970000000001,159.94700000000003L693.3560000000001,158.00400000000002L691.2940000000001,157.18900000000002L688.9620000000001,158.747L686.5130000000001,159.877L684.8040000000002,162.87300000000002L683.6400000000002,166.18L682.6680000000002,165.98600000000002L681.1150000000002,168.71L677.3800000000002,167.663L676.4460000000003,166.769L676.2100000000003,163.386L676.8700000000002,161.596L677.4910000000002,160.506L679.4740000000002,160.193L680.9510000000001,158.869L681.4910000000001,154.124L683.8230000000001,152.566L684.21,150.621L683.623,145.955L683.855,144.282L682.529,140.282L680.388,138.339L680.62,136.666L682.486,135.92499999999998L681.862,134.487L680.538,133.01L680.732,132.03799999999998L678.708,130.523L675.908,130.37L673.301,129.244L671.667,128.312L669.139,128.31400000000002L667.037,125.67100000000002L665.52,125.16700000000002L663.109,125.59700000000002L661.202,124.51000000000002L658.168,123.50000000000001L655.563,124.90200000000002L653.737,127.47000000000001L653.7389999999999,129.99800000000002L655.3349999999999,131.63000000000002L655.2579999999999,133.03000000000003L653.002,133.18800000000002L650.942,134.901L650.127,136.96300000000002L650.674,139.80200000000002L650.327,143.57500000000002L648.576,142.215L648.229,145.988L646.984,145.639L647.527,143.422L647.0590000000001,141.71099999999998L647.5250000000001,140.89399999999998L647.0570000000001,139.18299999999996L644.8420000000001,141.16799999999998L643.7160000000001,143.77499999999998L642.3540000000002,142.998L641.4220000000001,144.63199999999998L640.7220000000001,144.59399999999997L640.2200000000001,148.63899999999995L638.5090000000001,149.10699999999994L637.8880000000001,150.19699999999995L638.4730000000002,152.33599999999996L638.7880000000002,156.84699999999995L636.6920000000002,161.78799999999995L635.3320000000002,163.53899999999996L636.7340000000003,166.14399999999995L637.0870000000002,169.95499999999996L636.2720000000002,172.01699999999997L636.0400000000002,173.68999999999997L636.7810000000002,175.55599999999998L641.3390000000002,184.65599999999998L642.5860000000001,187.533L643.1350000000001,192.89999999999998L642.9840000000002,198.22799999999998L641.5880000000002,203.207L640.0350000000002,205.93099999999998L638.6780000000002,210.20999999999998L637.1250000000002,212.93399999999997L635.0650000000003,214.64699999999996L644.5150000000003,213.89999999999995L659.6450000000003,212.05899999999994L668.1230000000003,211.11799999999994L668.2020000000002,212.24599999999992L676.4070000000003,211.14999999999992L689.8620000000003,209.0769999999999L690.2490000000003,207.13199999999992L692.1510000000003,203.16299999999993L693.1610000000003,202.65699999999993L693.5840000000003,197.48399999999992L693.7780000000002,196.51199999999992L694.7100000000003,194.87799999999993L697.1970000000002,193.04799999999992L696.9610000000002,189.6649999999999L697.4650000000003,188.1479999999999L698.9800000000002,186.1239999999999L700.3420000000002,186.9009999999999L700.5000000000002,189.1569999999999L701.5100000000002,188.6509999999999L702.4420000000002,187.0169999999999L702.5950000000003,184.2169999999999L702.0890000000003,183.2069999999999L702.7460000000003,178.8889999999999ZM675.627,115.044L673.6819999999999,114.657L673.7609999999999,115.785L671.8179999999999,117.926L673.7629999999999,118.313L676.0189999999999,118.155L677.2229999999998,116.676L675.6269999999998,115.044ZM660.5269999999999,108.601L659.6329999999999,109.535L658.0369999999999,107.90299999999999L655.588,109.03299999999999L651.853,107.98599999999999L652.083,103.785L651.577,102.77499999999999L649.049,102.77699999999999L644.6949999999999,105.34799999999998L639.6389999999999,105.35199999999999L636.0619999999999,106.56099999999999L635.2449999999999,106.095L633.4579999999999,107.963L630.2699999999999,109.755L628.4439999999998,112.323L626.5369999999998,111.23599999999999L624.7879999999998,112.404L623.1919999999998,110.77199999999999L621.6369999999998,110.96799999999999L619.3429999999998,111.826L617.5149999999999,111.866L616.7739999999999,110L615.5289999999999,109.651L613.3099999999998,106.58L612.5309999999998,105.414L610.0799999999998,104.016L605.8789999999998,103.786L604.1679999999998,104.254L603.5059999999997,103.516L601.4079999999998,105.929L599.8529999999998,106.125L600.1609999999998,103.052L598.6419999999998,100.022L597.1249999999998,99.518L596.2289999999998,97.924L593.2759999999998,100.57100000000001L592.3059999999998,102.90500000000002L589.8949999999999,103.33500000000002L588.5349999999999,105.08600000000003L586.2029999999999,106.64400000000003L580.0979999999998,107.85500000000003L577.2619999999998,110.93000000000004L571.3529999999998,113.69600000000004L571.5869999999999,114.55100000000004L574.0769999999999,115.24900000000004L575.9859999999999,118.86400000000003L591.3899999999999,122.23400000000004L596.0589999999999,124.17500000000004L598.9759999999999,124.75600000000004L600.4139999999999,124.13200000000005L603.6039999999999,124.86800000000005L605.977,125.13800000000005L607.067,125.75900000000004L607.886,128.75300000000004L610.531,129.17800000000005L612.2819999999999,130.53800000000007L612.597,135.04900000000006L611.627,137.38300000000007L615.127,137.57400000000007L614.429,140.06400000000008L614.352,141.46400000000008L616.376,142.97900000000007L617.036,141.18900000000008L619.7149999999999,135.85900000000007L620.5679999999999,133.09700000000007L621.8489999999998,130.21800000000007L623.0149999999999,129.43900000000008L623.4409999999999,126.79400000000008L624.531,127.41500000000008L624.727,128.9710000000001L626.593,128.23000000000008L628.029,125.07900000000008L629.118,125.70000000000007L630.595,124.37600000000008L630.908,126.35900000000008L629.898,126.86500000000008L628.928,129.19900000000007L630.445,129.70300000000006L631.571,127.09600000000006L633.748,125.81100000000006L635.34,122.38700000000006L637.9060000000001,121.68500000000006L644.128,120.90200000000006L645.681,118.17800000000005L648.792,117.78600000000006L653.927,118.90900000000006L657.0020000000001,121.74500000000006L658.6750000000001,121.97700000000006L658.3620000000001,119.99400000000006L659.0600000000001,117.50400000000006L662.4050000000001,117.96800000000006L668.9780000000001,118.46800000000006L670.844,117.72700000000006L668.431,115.62900000000006L668.508,114.22900000000006L664.618,113.45500000000006L665.5120000000001,112.52100000000006L664.927,110.38200000000006L666.755,110.34200000000006L665.742,108.32200000000006L666.1289999999999,106.37700000000007L664.8839999999999,106.02800000000006L663.1349999999999,107.19600000000007L661.3069999999999,107.23600000000008L660.5299999999999,108.59800000000007ZM609.876,92.349L608.669,91.3L605.286,91.536L602.992,92.394L599.649,94.458L597.513,97.571L597.398,99.67099999999999L598.798,99.74799999999999L600.59,102.93599999999999L602.803,98.42299999999999L607.582,93.207L609.41,93.16699999999999L609.876,92.35ZM597.3779999999999,76.92L595.512,77.661L592.4409999999999,79.88L588.5149999999999,82.33399999999999L587.1939999999998,83.38499999999999L588.3619999999999,85.13399999999999L590.9669999999999,83.73199999999999L591.1609999999998,82.75999999999999L594.7759999999998,80.85099999999998L596.2529999999998,79.52699999999999L597.3789999999998,76.91999999999999Z"
                            className="sm_state_MI"
                            opacity="1"
                            strokeOpacity="1"
                            strokeWidth="0.6249999999999999"
                            strokeLinejoin="round"
                            transform="matrix(1.14,0,0,1.14,0,0)"
                          />
                          <text
                            x="755.8199999999999"
                            y="210.89999999999998"
                            textAnchor="middle"
                            stroke="none"
                            strokeWidth="0"
                            transform="matrix(1.14,0,0,1.14,-105.8148,-29.526)"
                          >
                            <tspan
                              dy="4.009374999999977"
                              style={{
                                WebkitTapHighlightColor: "rgba(0, 0, 0, 0)",
                              }}
                            >
                              MI
                            </tspan>
                          </text>
                        </a>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* <section className="flex bg-white md:flex-row md:h-screen flex-col-reverse items-center w-full px-1 pb-6 md:pb-12 gap-x-4">
          <div className="md:w-4/12 w-full">
            <ul className="circles opacity-60">
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
            </ul>
            <h2 className="inline-block md:text-right w-full md:mt-0 py-3 text-transparent bg-clip-text bg-gradient-to-r from-primary to-black sm:text-4xl md:text-5xl text-2xl font-bold md:my-2 text-center">
              The Colorado Chapter
            </h2>
          </div>
          <div className="md:w-8/12 md:ml-0 w-full flex justify-center items-center">
            <div className="container">
              <div className="banner-map">
                <div className="map-wrapper">
                  <div id="svgMap">
                    <svg
                      height="100%"
                      version="1.1"
                      width="100%"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="xMinYMin"
                      viewBox="0 0 1100 678"
                    >
                      <g id="US-HI" className="defaultColor">
                        <a href="/states/HI">
                          <path
                            title="HI"
                            d="M250.64,510.99L247.509,511.16200000000003L243.10299999999998,513.794L242.44299999999998,515.73L245.404,517.904L249.444,518.984L252.539,513.13L250.637,510.99ZM233.63,520.573L236.03199999999998,518.135L232.93499999999997,518.512L233.62999999999997,520.573ZM281.413,525.372L278.918,523.05L276.676,525.602L274.31899999999996,526.6279999999999L277.21299999999997,532.184L279.376,529.997L283.11199999999997,533.0269999999999L285.54799999999994,531.2159999999999L284.97799999999995,528.6429999999999L282.4839999999999,528.4279999999999L281.4119999999999,525.3769999999998ZM294.819,533.737L293.966,536.6179999999999L298.57800000000003,536.4799999999999L302.814,537.4579999999999L305.844,535.8289999999998L306.06,535.0199999999999L300.548,533.9739999999998L300.298,534.5779999999999L294.82,533.7369999999999ZM308.656,537.957L306.846,538.891L308.077,542.901L310.924,543.1279999999999L311.84799999999996,546.555L314.80899999999997,547.886L318.42999999999995,546.86L321.43999999999994,544.673L315.11799999999994,539.623L308.66099999999994,537.9630000000001ZM301.974,544.621L304.126,543.208L302.349,540.555L300.265,540.271L299.07,541.524L300.289,542.093L300.928,544.655L301.976,544.621ZM309.947,549.048L308.398,547.7620000000001L306.964,549.687L309.947,549.048ZM346.884,571.319L343.296,567.9159999999999L343.341,566.925L340.95,566.482L340.86899999999997,563.472L333.64799999999997,558.4979999999999L330.638,557.736L326.26399999999995,555.096L323.45199999999994,555.917L325.0249999999999,559.868L320.3019999999999,566.908L322.02199999999993,569.64L323.8569999999999,574.741L324.9189999999999,582.781L328.9389999999999,585.41L331.4199999999999,581.3439999999999L335.7799999999999,578.0169999999999L341.1429999999999,576.4889999999999L345.6969999999999,573.4789999999999L346.8799999999999,571.3149999999999Z"
                            className="sm_state_HI"
                            opacity="1"
                            strokeOpacity="1"
                            strokeWidth="0.6249999999999999"
                            strokeLinejoin="round"
                            transform="matrix(1.14,0,0,1.14,0,0)"
                          />
                          <rect
                            x="339"
                            y="636.05"
                            width="17.4"
                            height="16.099999999999998"
                            r="3.2199999999999998"
                            rx="3.2199999999999998"
                            ry="3.2199999999999998"
                            opacity="1"
                            strokeOpacity="1"
                            strokeWidth="0.6249999999999999"
                            strokeLinejoin="round"
                            transform="matrix(1.14,0,0,1.14,-48.678,-90.174)"
                          />
                          <text
                            x="347.7"
                            y="644.0999999999999"
                            textAnchor="middle"
                            stroke="none"
                            strokeWidth="0"
                            transform="matrix(1.14,0,0,1.14,-48.678,-90.174)"
                          >
                            <tspan
                              style={{
                                WebkitTapHighlightColor: "rgba(0, 0, 0, 0)",
                              }}
                              dy="4.006249999999909"
                            >
                              HI
                            </tspan>
                          </text>
                        </a>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}
        <div
          className="flex flex-col items-center w-full px-1 bg-contain bg-no-repeat bg-bottom"
          style={{
            backgroundImage:
              "url(https://sapec-tan.vercel.app/assets/images/client/aboutbetibg.png)",
          }}
        >
          <div className="h-[1px] bg-gray-300 sm:w-10/12 mb-2 w-full"></div>
          <h1 className="text-primary md:text-3xl text-2xl font-bold text-center">
            About BETI
          </h1>
          <p className="text-base font-medium text-center max-w-[900px] mt-5 text-gray-700">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation.sdf
          </p>
          <div className="my-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-2/3">
            <div className="border border-gray-500 hover:-translate-y-2 hover:shadow-primary hover:shadow-lg shadow-md shadow-gray-500 rounded-lg transition duration-400 p-4 gap-3 flex-col flex items-center sm:items-baseline">
              <div className="Group8 h-16">
                <img
                  alt="Engineering Solutions"
                  loading="lazy"
                  width="64"
                  height="64"
                  decoding="async"
                  data-nimg="1"
                  style={{ color: "transparent" }}
                  // srcSet="/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=64&q=75 1x, /_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=128&q=75 2x"
                  src="https://sapec-tan.vercel.app/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=64&q=75"
                />
              </div>
              <div className="text-black text-base font-semibold font-['General_Sans']">
                System Perspective
              </div>
              <div className="text-black text-sm font-normal font-['General_Sans'] text-center sm:text-left">
                Emphasizing a holistic approach to project management and
                engineering solutions.
              </div>
            </div>
            <div className="border border-gray-500 hover:-translate-y-2 hover:shadow-primary hover:shadow-lg shadow-md shadow-gray-500 rounded-lg transition duration-400 p-4 gap-3 flex-col flex items-center sm:items-baseline">
              <div className="Group8 h-16">
                <img
                  alt="Engineering Solutions"
                  loading="lazy"
                  width="64"
                  height="64"
                  decoding="async"
                  data-nimg="1"
                  style={{ color: "transparent" }}
                  // srcSet="/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=64&q=75 1x, /_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=128&q=75 2x"
                  src="https://sapec-tan.vercel.app/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid2.png&w=64&q=75"
                />
              </div>
              <div className="text-black text-base font-semibold font-['General_Sans']">
                Agility
              </div>
              <div className="text-black text-sm font-normal font-['General_Sans'] text-center sm:text-left">
                Emphasizing a holistic approach to project management and
                engineering solutions.
              </div>
            </div>
            <div className="border border-gray-500 hover:-translate-y-2 hover:shadow-primary hover:shadow-lg shadow-md shadow-gray-500 rounded-lg transition duration-400 p-4 gap-3 flex-col flex items-center sm:items-baseline">
              <div className="Group8 h-16">
                <img
                  alt="Engineering Solutions"
                  loading="lazy"
                  width="64"
                  height="64"
                  decoding="async"
                  data-nimg="1"
                  style={{ color: "transparent" }}
                  // srcSet="/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=64&q=75 1x, /_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=128&q=75 2x"
                  src="https://sapec-tan.vercel.app/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid3.png&w=64&q=75"
                />
              </div>
              <div className="text-black text-base font-semibold font-['General_Sans']">
                New Innovation
              </div>
              <div className="text-black text-sm font-normal font-['General_Sans'] text-center sm:text-left">
                Emphasizing a holistic approach to project management and
                engineering solutions.
              </div>
            </div>
            <div className="border border-gray-500 hover:-translate-y-2 hover:shadow-primary hover:shadow-lg shadow-md shadow-gray-500 rounded-lg transition duration-400 p-4 gap-3 flex-col flex items-center sm:items-baseline">
              <div className="Group8 h-16">
                <img
                  alt="Engineering Solutions"
                  loading="lazy"
                  width="64"
                  height="64"
                  decoding="async"
                  data-nimg="1"
                  style={{ color: "transparent" }}
                  // srcSet="/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=64&q=75 1x, /_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=128&q=75 2x"
                  src="https://sapec-tan.vercel.app/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid4.png&w=64&q=75"
                />
              </div>
              <div className="text-black text-base font-semibold font-['General_Sans']">
                Process Excellence
              </div>
              <div className="text-black text-sm font-normal font-['General_Sans'] text-center sm:text-left">
                Emphasizing a holistic approach to project management and
                engineering solutions.
              </div>
            </div>
            <div className="border border-gray-500 hover:-translate-y-2 hover:shadow-primary hover:shadow-lg shadow-md shadow-gray-500 rounded-lg transition duration-400 p-4 gap-3 flex-col flex items-center sm:items-baseline">
              <div className="Group8 h-16">
                <img
                  alt="Engineering Solutions"
                  loading="lazy"
                  width="64"
                  height="64"
                  decoding="async"
                  data-nimg="1"
                  style={{ color: "transparent" }}
                  // srcSet="/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=64&q=75 1x, /_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=128&q=75 2x"
                  src="https://sapec-tan.vercel.app/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid5.png&w=64&q=75"
                />
              </div>
              <div className="text-black text-base font-semibold font-['General_Sans']">
                Ecosystem Innovation
              </div>
              <div className="text-black text-sm font-normal font-['General_Sans'] text-center sm:text-left">
                Emphasizing a holistic approach to project management and
                engineering solutions.
              </div>
            </div>
            <div className="border border-gray-500 hover:-translate-y-2 hover:shadow-primary hover:shadow-lg shadow-md shadow-gray-500 rounded-lg transition duration-400 p-4 gap-3 flex-col flex items-center sm:items-baseline">
              <div className="Group8 h-16">
                <img
                  alt="Engineering Solutions"
                  loading="lazy"
                  width="64"
                  height="64"
                  decoding="async"
                  data-nimg="1"
                  style={{ color: "transparent" }}
                  // srcSet="/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=64&q=75 1x, /_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid1.png&w=128&q=75 2x"
                  src="https://sapec-tan.vercel.app/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fgrid6.png&w=64&q=75"
                />
              </div>
              <div className="text-black text-base font-semibold font-['General_Sans']">
                Community & Co-Creation:
              </div>
              <div className="text-black text-sm font-normal font-['General_Sans'] text-center sm:text-left">
                Emphasizing a holistic approach to project management and
                engineering solutions.
              </div>
            </div>
          </div>
          <p className="font-semibold text-xs md:text-base text-center md:w-5/12 mt-5 text-gray-700 my-16 md:mb-36 md:mt-20">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation.
          </p>
        </div>
        <div className="flex flex-col items-center w-full bg-gradient-to-t from-primary to-primary sm:py-20 py-5 sm:px-10 px-3 gap-3">
          <div className="text-center text-secondary text-4xl font-semibold font-['General_Sans']">
            About SANPEC
          </div>
          <div className="text-center text-white text-base font-normal font-['General_Sans'] max-w-[700px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation.
          </div>
          <img
            alt="Introduction to BETI (SANPEC)"
            loading="lazy"
            width="500"
            height="500"
            decoding="async"
            data-nimg="1"
            className="sm:mt-20 rounded-2xl w-full max-w-6xl"
            style={{ color: "transparent" }}
            // srcSet="/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fintro.png&w=640&q=75 1x, /_next/image?url=%2Fassets%2Fimages%2Fclient%2Fintro.png&w=1080&q=75 2x"
            src="https://sapec-tan.vercel.app/_next/image?url=%2Fassets%2Fimages%2Fclient%2Fintro.png&w=640&q=75"
          />
          <div className="Rectangle95 bg-white rounded-lg"></div>
        </div>
        <div
          className="flex flex-col sm:py-14 sm:px-5 py-4 w-full bg-cover bg-no-repeat bg-center px-4 gap-6 bg-opacity-50"
          style={{
            backgroundImage:
              "url(https://sapec-tan.vercel.app/assets/images/client/pole-bg.png)",
          }}
        >
          <div>
            <div className="text-sky-900 sm:text-4xl text-2xl font-semibold mb-2 font-['General_Sans']">
              Mission
            </div>
            <div className="text-black max-w-[500px] text-opacity-80 font-normal sm:text-base text-xs font-['General_Sans']">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor
              sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim
              veniam, quis nostrud exercitation.
            </div>
          </div>
          <div className="md:self-end md:justify-end">
            <div className="text-sky-900 sm:text-4xl text-2xl font-semibold mb-2 font-['General_Sans']">
              Vision
            </div>
            <div className="text-black max-w-[500px] text-opacity-80 font-normal sm:text-base text-xs font-['General_Sans']">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor
              sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim
              veniam, quis nostrud exercitation.
            </div>
          </div>
        </div>
        <div className="bg-black p-10 text-white">
          <div className="flex flex-col items-center justify-center">
            <div className="container text-center">
              <span className="font-heading lg:text-6xl md:text-4xl text-2xl">
                BETI
              </span>
              <div className="space-y-4">
                <p className="tex-xl max-w-xl mx-auto font-semibold text-white text-center">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna
                </p>
                <div
                  data-orientation="horizontal"
                  role="none"
                  className="shrink-0 w-full h-[3px] bg-white"
                ></div>
                <div className="flex items-center justify-between">
                  <p className="text-base text-white">
                    Copyright 2025 BETI. All rights reserved.
                  </p>
                  <div className="flex gap-2">
                    <a href="#" className="text-sm text-white">
                      <span className="icon-[fe--facebook] text-xl"></span>
                    </a>
                    <a href="#" className="text-sm text-white">
                      <span className="icon-[mdi--linkedin] text-xl"></span>
                    </a>
                    <a href="#" className="text-sm text-white">
                      <span className="icon-[fa6-brands--square-x-twitter] text-xl"></span>
                    </a>
                    <a href="#" className="text-sm text-white">
                      <span className="icon-[mdi--youtube] text-xl"></span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section
        aria-label="Notifications alt+T"
        tabIndex={-1}
        aria-live="polite"
        aria-relevant="additions text"
        aria-atomic="false"
      ></section>
    </div>
  );
}

export default App;
