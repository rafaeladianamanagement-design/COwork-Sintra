export default function Pricing() {
  const plans = [
    {
      name: 'Day Pass',
      price: '€25',
      period: 'per day',
      description: 'Perfect for occasional use or when visiting Sintra.',
      features: [
        'Access to hot desk area',
        'High-speed WiFi',
        'Coffee & tea',
        'Kitchen access',
        'Printing (10 pages)',
        'Meeting room access (2 hours)',
      ],
      popular: false,
    },
    {
      name: 'Flexible Membership',
      price: '€199',
      period: 'per month',
      description: 'Great for freelancers and remote workers.',
      features: [
        'Unlimited hot desk access',
        'High-speed WiFi',
        'Coffee & tea',
        'Kitchen access',
        'Printing (50 pages)',
        'Meeting room access (10 hours)',
        'Mail handling',
        'Networking events',
      ],
      popular: true,
    },
    {
      name: 'Dedicated Desk',
      price: '€399',
      period: 'per month',
      description: 'Your own dedicated workspace with storage.',
      features: [
        'Dedicated desk with storage',
        'High-speed WiFi',
        'Coffee & tea',
        'Kitchen access',
        'Unlimited printing',
        'Meeting room access (20 hours)',
        'Mail handling',
        'Networking events',
        '24/7 access',
        'Lockable storage',
      ],
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Choose Your Perfect Plan
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Flexible pricing options to suit your work style and budget.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-8 bg-white rounded-2xl shadow-sm border ${
                  plan.popular
                    ? 'border-blue-600 ring-2 ring-blue-600/20'
                    : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                  <p className="mt-4 text-gray-600">{plan.description}</p>
                </div>

                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <svg
                        className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <a
                    href="#contact"
                    className={`w-full block text-center px-6 py-3 rounded-lg font-medium transition-colors ${
                      plan.popular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    Get Started
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional pricing info */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Need Something Custom?
          </h3>
          <p className="text-gray-600 mb-8">
            We offer custom solutions for teams and businesses. Contact us to discuss your specific needs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">Private Offices</div>
              <p className="text-gray-600">From €599/month</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">Team Packages</div>
              <p className="text-gray-600">Custom pricing</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">Event Space</div>
              <p className="text-gray-600">From €150/day</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
