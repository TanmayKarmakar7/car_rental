import User from "../models/user.model.js"; // Adjust this path to your actual User model
import OwnerRequest from "../models/ownerRequest.model.js";

export const requestOwnerRole = async (req, res) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please log in first.",
      });
    }

    const {
      fullName,
      email,
      contactNumber,
      carName,
      brand,
      year,
      city,
    } = req.body;

    // Validate required fields
    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !carName?.trim() ||
      !brand?.trim() ||
      !year ||
      !city?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Only approved owners can list cars
    if (req.user.role === "owner") {
      return res.status(400).json({
        success: false,
        message: "You already have owner access.",
      });
    }

    // Prevent duplicate pending requests
    const existingRequest = await OwnerRequest.findOne({
      user: userId,
      status: "pending",
    });

    if (existingRequest) {
      return res.status(409).json({
        success: false,
        message: "You already have a pending owner application.",
      });
    }

    const currentYear = new Date().getFullYear();

    if (
      !Number.isInteger(Number(year)) ||
      Number(year) < 1900 ||
      Number(year) > currentYear + 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid manufacturing year.",
      });
    }

    const ownerRequest = await OwnerRequest.create({
      user: userId,
      fullName: fullName.trim(),
      email: email.trim(),
      contactNumber: contactNumber?.trim() || "",
      carName: carName.trim(),
      brand: brand.trim(),
      year: Number(year),
      city: city.trim(),
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Owner application submitted successfully.",
      request: ownerRequest,
    });
  } catch (error) {
    console.error("Owner request error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit owner application.",
    });
  }
};




export const getOwnerRequests = async (req, res) => {
  try {
    const requests = await OwnerRequest.find()
      .sort({ createdAt: -1 })
      .populate("user", "name email");

    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    console.error("Fetch owner requests error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch owner applications.",
    });
  }
};




export const updateOwnerRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application status."
            });
        }

        const request = await OwnerRequest.findById(id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Application not found."
            });
        }

        request.status = status;
        await request.save();

        if (status === "approved") {
            await User.findByIdAndUpdate(request.user, { role: "owner" });
        }

        res.json({
            success: true,
            message: `Application ${status} successfully.`
        });
    } catch (error) {
        console.error("Update owner request error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to update application."
        });
    }
};
