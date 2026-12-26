import React, { useState } from 'react';
import { MapPin, User, Phone, Home, Package } from 'lucide-react';
import ErrorMessage from '../ErrorMessage';
import ImageUploadSection from '../ImageUploadSection';
import { uploadImagesToImgBB } from '../../services/imageUploadService';

interface PunarAshaCommunityFormData {
  location: string;
  address: string;
  beneficiaryName: string;
  beneficiaryContact: string;
  /**
   * Free-text description of specific items needed
   * Example: "2 sets of children's clothes (age 8), 1 ceiling fan, 1 study table"
   */
  itemsNeeded: string;
  quantityNeeded: string;
  urgency: 'low' | 'medium' | 'high';
  /**
   * Situation/background description – why support is needed
   */
  description: string;
}

interface PunarAshaCommunityFormProps {
  onSubmit: (data: PunarAshaCommunityFormData) => void;
  loading?: boolean;
}

const PunarAshaCommunityForm: React.FC<PunarAshaCommunityFormProps> = ({ onSubmit, loading = false }) => {
  const [formData, setFormData] = useState<PunarAshaCommunityFormData>({
    location: '',
    address: '',
    beneficiaryName: '',
    beneficiaryContact: '',
    itemsNeeded: '',
    quantityNeeded: '',
    urgency: 'medium',
    description: ''
  });
  const [error, setError] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadingImage, setUploadingImage] = useState(false);

  const cities = [
    'vijayawada', 'guntur', 'visakhapatnam', 'tirupati', 'kakinada',
    'nellore', 'kurnool', 'rajahmundry', 'kadapa', 'anantapur',
    'kalasalingam academy of research and education', 'krishnan koil',
    'srivilliputtur', 'rajapalayam', 'virudhunagar'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = (): boolean => {
    if (
      !formData.location ||
      !formData.address ||
      !formData.beneficiaryName ||
      !formData.beneficiaryContact ||
      !formData.itemsNeeded ||
      !formData.quantityNeeded
    ) {
      setError('Please fill in all required fields.');
      return false;
    }

    if (selectedFiles.length === 0) {
      setError('Please upload at least one image.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    try {
      let imageUrls: string[] = [];
      if (selectedFiles.length > 0) {
        setUploadingImage(true);
        try {
          imageUrls = await uploadImagesToImgBB(selectedFiles);
          if (!Array.isArray(imageUrls) || imageUrls.length === 0) {
            setError('Failed to upload images. Please try again.');
            return;
          }
        } catch {
          setError('Failed to upload images. Please try again.');
          return;
        }
      }

      const submissionData: any = { ...formData };

      // For backward compatibility, also send a simple requestedItems array
      // by splitting the free-text itemsNeeded field on commas.
      if (formData.itemsNeeded) {
        const requestedItems = formData.itemsNeeded
          .split(',')
          .map(item => item.trim())
          .filter(Boolean);
        if (requestedItems.length > 0) {
          submissionData.requestedItems = requestedItems;
        }
        submissionData.itemsNeeded = formData.itemsNeeded;
      }

      if (imageUrls.length > 0) {
        submissionData.imageUrls = imageUrls;
        submissionData.imageUrl = imageUrls[0];
      }
      // Cap perceived submit time to ~3s
      await Promise.race([
        new Promise((resolve) => setTimeout(resolve, 3000)),
        new Promise((resolve) => { onSubmit(submissionData); resolve(null); })
      ]);
    } catch (err) {
      console.error('Error uploading images:', err);
      setError(err instanceof Error ? err.message : 'Failed to upload images. Please try again.');
    } finally {
      setUploadingImage(false);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-purple-500 p-3 rounded-full">
          <Home className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">🔄 PunarAsha Request</h2>
          <p className="text-gray-300">Request items for rehabilitation and rebuilding lives</p>
        </div>
      </div>

      <ErrorMessage error={error} className="mb-6" />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              Location <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              >
                <option value="">Select location</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city.charAt(0).toUpperCase() + city.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="text-white text-sm font-medium mb-2 block">
            Delivery Address <span className="text-red-400">*</span>
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            className="w-full py-3 px-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            rows={2}
            placeholder="Enter complete address for item delivery"
            required
          />
        </div>

        {/* Beneficiary Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              Beneficiary Name <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                name="beneficiaryName"
                value={formData.beneficiaryName}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Name of person/family in need"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              Contact Number <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="tel"
                name="beneficiaryContact"
                value={formData.beneficiaryContact}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Contact number"
                required
              />
            </div>
          </div>
        </div>

        {/* Requested Items (free text instead of categories) */}
        <div>
          <label className="text-white text-sm font-medium mb-2 block">
            What items do you need? <span className="text-red-400">*</span>
          </label>
          <p className="text-gray-400 text-xs mb-2">
            Please list the exact items you need for rehabilitation. Example: clothes for 2 children (ages 6 and 9),
            1 ceiling fan, basic kitchen utensils, school bag, etc.
          </p>
          <textarea
            name="itemsNeeded"
            value={formData.itemsNeeded}
            onChange={handleInputChange}
            className="w-full py-3 px-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            rows={3}
            placeholder="Describe the items you need (e.g., 3 bedsheets, 1 fan, 2 school uniforms for Class 5)..."
            required
          />
        </div>

        {/* Quantity and Urgency */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              Quantity Needed <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                name="quantityNeeded"
                value={formData.quantityNeeded}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Specify quantities (e.g., 1 TV, 2 chairs)"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              Urgency Level
            </label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleInputChange}
              className="w-full py-3 px-4 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-white text-sm font-medium mb-2 block">
            Situation Description <span className="text-red-400">*</span>
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            className="w-full py-3 px-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            rows={4}
            placeholder="Describe the rehabilitation needs and how these items will help rebuild their life..."
            required
          />
        </div>

        <ImageUploadSection
          label="Upload relevant images (max 3)"
          maxImages={3}
          disabled={uploadingImage}
          value={selectedFiles}
          onChange={setSelectedFiles}
        />

        <button
          type="submit"
          disabled={loading || uploadingImage}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
        >
          {(loading || uploadingImage) ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
              {uploadingImage ? 'Uploading Images...' : 'Submitting Request...'}
            </>
          ) : (
            'Submit Rehabilitation Support Request'
          )}
        </button>
      </form>
    </div>
  );
};

export default PunarAshaCommunityForm;