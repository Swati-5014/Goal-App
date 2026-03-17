class Goal < ApplicationRecord
  validates :title, presence: true, length: { minimum: 3 }
  validates :description, presence: true
  validates :deadline, presence: true
  validates :progress, presence: true,
                       numericality: { greater_than_or_equal_to: 0, less_than_or_equal_to: 100 }

  validate :deadline_cannot_be_in_past

  def deadline_cannot_be_in_past
    if deadline.present? && deadline < Date.today
      errors.add(:deadline, "can't be in the past")
    end
  end
end