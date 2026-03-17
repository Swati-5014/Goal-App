Rails.application.routes.draw do
  namespace :api do
    resources :goals
  end
end
