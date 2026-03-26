class AddDeadlineToGoals < ActiveRecord::Migration[8.1]
  def change
    add_column :goals, :deadline, :date
  end
end
