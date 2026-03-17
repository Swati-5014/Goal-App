class Api::GoalsController < ApplicationController
  before_action :set_goal, only: [:show, :update, :destroy]

  # GET /api/goals
  def index
    goals = Goal.all
    render json: goals
  end

  # GET /api/goals/:id
  def show
    render json: @goal
  end

  # POST /api/goals
  def create
    goal = Goal.new(goal_params)

    if goal.save
      render json: goal, status: :created
    else
      render json: { errors: goal.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # PUT /api/goals/:id
  def update
    if @goal.update(goal_params)
      render json: @goal
    else
      render json: { errors: @goal.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # DELETE /api/goals/:id
  def destroy
    @goal.destroy
    render json: { message: "Goal deleted successfully" }
  end

  private

  def set_goal
    @goal = Goal.find(params[:id])
  end

  def goal_params
    params.require(:goal).permit(:title, :description, :deadline, :progress)
  end
end