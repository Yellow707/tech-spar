export const defaultCategories = [
  {
    id: 'housing',
    name: 'Housing',
    type: 'needs',
    icon: '🏠',
    color: '#218289',
    order: 1,
    defaultBudgetPercentage: 30,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'rent', name: 'Rent/Mortgage', icon: '🏢' },
      { id: 'utilities', name: 'Utilities', icon: '⚡' },
      { id: 'insurance', name: 'Insurance', icon: '🛡️' },
      { id: 'maintenance', name: 'Maintenance', icon: '🧰' }
    ]
  },
  {
    id: 'food',
    name: 'Food and Groceries',
    type: 'needs',
    icon: '🛒',
    color: '#1f7a53',
    order: 2,
    defaultBudgetPercentage: 10,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'groceries', name: 'Groceries', icon: '🥕' },
      { id: 'market', name: 'Farmers Market', icon: '🥬' },
      { id: 'delivery', name: 'Meal Delivery', icon: '📦' }
    ]
  },
  {
    id: 'transportation',
    name: 'Transportation',
    type: 'needs',
    icon: '🚌',
    color: '#0e88b6',
    order: 3,
    defaultBudgetPercentage: 5,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'car', name: 'Car Payment', icon: '🚗' },
      { id: 'gas', name: 'Gas', icon: '⛽' },
      { id: 'car-insurance', name: 'Car Insurance', icon: '🛡️' },
      { id: 'maintenance-vehicle', name: 'Maintenance', icon: '🔧' },
      { id: 'public', name: 'Public Transport', icon: '🚉' }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    type: 'needs',
    icon: '🩺',
    color: '#b43757',
    order: 4,
    defaultBudgetPercentage: 3,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'insurance-health', name: 'Insurance', icon: '💊' },
      { id: 'doctor', name: 'Doctor Visits', icon: '🧑‍⚕️' },
      { id: 'pharmacy', name: 'Pharmacy', icon: '💊' },
      { id: 'dental', name: 'Dental', icon: '🦷' }
    ]
  },
  {
    id: 'education',
    name: 'Education',
    type: 'needs',
    icon: '🎓',
    color: '#7a5eb0',
    order: 5,
    defaultBudgetPercentage: 2,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'tuition', name: 'Tuition', icon: '🏫' },
      { id: 'books', name: 'Books', icon: '📚' },
      { id: 'courses', name: 'Courses', icon: '💻' }
    ]
  },
  {
    id: 'childcare',
    name: 'Childcare',
    type: 'needs',
    icon: '🧸',
    color: '#d47c3a',
    order: 6,
    defaultBudgetPercentage: 2,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'daycare', name: 'Daycare', icon: '👶' },
      { id: 'babysitting', name: 'Babysitting', icon: '🍼' },
      { id: 'essentials', name: "Children's Essentials", icon: '🧦' }
    ]
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    type: 'wants',
    icon: '🎬',
    color: '#c23a73',
    order: 7,
    defaultBudgetPercentage: 6,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'movies', name: 'Movies', icon: '🍿' },
      { id: 'gaming', name: 'Gaming', icon: '🎮' },
      { id: 'hobbies', name: 'Hobbies', icon: '🎨' }
    ]
  },
  {
    id: 'dining',
    name: 'Dining and Restaurants',
    type: 'wants',
    icon: '🍽️',
    color: '#d45c00',
    order: 8,
    defaultBudgetPercentage: 5,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'fast-food', name: 'Fast Food', icon: '🍔' },
      { id: 'casual', name: 'Casual Dining', icon: '🍕' },
      { id: 'fine', name: 'Fine Dining', icon: '🍷' }
    ]
  },
  {
    id: 'shopping',
    name: 'Shopping and Fashion',
    type: 'wants',
    icon: '🛍️',
    color: '#9b59b6',
    order: 9,
    defaultBudgetPercentage: 5,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'clothing', name: 'Clothing', icon: '👗' },
      { id: 'accessories', name: 'Accessories', icon: '🧣' },
      { id: 'designer', name: 'Designer Items', icon: '💍' }
    ]
  },
  {
    id: 'subscriptions',
    name: 'Subscriptions and Memberships',
    type: 'wants',
    icon: '📺',
    color: '#16a085',
    order: 10,
    defaultBudgetPercentage: 3,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'streaming', name: 'Streaming Services', icon: '📺' },
      { id: 'gym', name: 'Gym Membership', icon: '🏋️' },
      { id: 'software', name: 'Software Subscriptions', icon: '💻' }
    ]
  },
  {
    id: 'travel',
    name: 'Travel and Vacation',
    type: 'wants',
    icon: '✈️',
    color: '#2980b9',
    order: 11,
    defaultBudgetPercentage: 4,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'flights', name: 'Flights', icon: '🛫' },
      { id: 'hotels', name: 'Hotels', icon: '🏨' },
      { id: 'activities', name: 'Tours and Activities', icon: '🗺️' }
    ]
  },
  {
    id: 'personal-care',
    name: 'Personal Care and Beauty',
    type: 'wants',
    icon: '💅',
    color: '#ff9ff3',
    order: 12,
    defaultBudgetPercentage: 2,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'haircut', name: 'Haircut', icon: '💇' },
      { id: 'spa', name: 'Spa', icon: '💆' },
      { id: 'cosmetics', name: 'Cosmetics', icon: '💄' }
    ]
  },
  {
    id: 'gifts',
    name: 'Gifts and Celebrations',
    type: 'wants',
    icon: '🎁',
    color: '#f39c12',
    order: 13,
    defaultBudgetPercentage: 3,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'birthdays', name: 'Birthday Gifts', icon: '🎂' },
      { id: 'holidays', name: 'Holiday Gifts', icon: '🎄' },
      { id: 'donations', name: 'Donations', icon: '🙏' }
    ]
  },
  {
    id: 'emergency',
    name: 'Emergency Fund',
    type: 'savings',
    icon: '🚨',
    color: '#c0392b',
    order: 14,
    defaultBudgetPercentage: 5,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'savings-account', name: 'Savings Account', icon: '🏦' },
      { id: 'cash', name: 'Cash Buffer', icon: '💵' }
    ]
  },
  {
    id: 'investments',
    name: 'Investments',
    type: 'savings',
    icon: '📈',
    color: '#27ae60',
    order: 15,
    defaultBudgetPercentage: 6,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'stocks', name: 'Stocks', icon: '📊' },
      { id: 'funds', name: 'Mutual Funds', icon: '💹' },
      { id: 'crypto', name: 'Crypto', icon: '🪙' }
    ]
  },
  {
    id: 'retirement',
    name: 'Retirement Savings',
    type: 'savings',
    icon: '🧓',
    color: '#8e44ad',
    order: 16,
    defaultBudgetPercentage: 3,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: '401k', name: '401(k)', icon: '🏦' },
      { id: 'ira', name: 'IRA', icon: '📑' },
      { id: 'pension', name: 'Pension', icon: '🧾' }
    ]
  },
  {
    id: 'debt',
    name: 'Debt Repayment',
    type: 'savings',
    icon: '💳',
    color: '#e74c3c',
    order: 17,
    defaultBudgetPercentage: 3,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'credit-cards', name: 'Credit Cards', icon: '💳' },
      { id: 'loans', name: 'Loans', icon: '🏦' },
      { id: 'student-loans', name: 'Student Loans', icon: '🎓' }
    ]
  },
  {
    id: 'goal-savings',
    name: 'Goal Savings',
    type: 'savings',
    icon: '🎯',
    color: '#3498db',
    order: 18,
    defaultBudgetPercentage: 2,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'home', name: 'Home Down Payment', icon: '🏡' },
      { id: 'car', name: 'Car Purchase', icon: '🚗' },
      { id: 'vacation', name: 'Vacation', icon: '🏖️' }
    ]
  },
  {
    id: 'insurance-savings',
    name: 'Insurance',
    type: 'savings',
    icon: '🛡️',
    color: '#95a5a6',
    order: 19,
    defaultBudgetPercentage: 1,
    canDelete: false,
    isActive: true,
    subcategories: [
      { id: 'life', name: 'Life Insurance', icon: '❤️' },
      { id: 'disability', name: 'Disability Insurance', icon: '🦽' },
      { id: 'umbrella', name: 'Umbrella Insurance', icon: '☂️' }
    ]
  }
];
