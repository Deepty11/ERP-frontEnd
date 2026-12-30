import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FaHome, FaUser } from 'react-icons/fa'
import { MdContactEmergency } from 'react-icons/md'
import { Dialog } from 'primereact/dialog'
import JobProfileComponent from '../components/feature_components/JobProfileComponent'
import ContactInfo from '../components/user_profile/ContactInfo'
import EmergencyContactInfo from '../components/user_profile/EmergencyContactInfo'
import GeneralInfo from '../components/user_profile/GeneralInfo'
import { initialJobProfileData } from '../data/JobProfileData'
import { initialContactInfoData, initialEmergencyContactInfoData, initialUserData } from '../data/UserData'
import userService from '../services/UserService'
import FormButtonComponent from '../components/form_components/FormButtonComponent'
import CardHeaderComponent from '../components/card/CardHeaderComponent'
import UserService from '../services/UserService'
import { useHerobar } from '../components/HerobarProvider.jsx'
import UploadPictureForm from '../components/user_profile/UploadPictureForm.jsx'
import { convertToBase64 } from '../utils/FileUtils.js'
import ProfileHeaderComponent from '../components/user_profile/ProfileHeaderComponent.jsx'
import SpinnerComponent from '../components/common_components/SpinnerComponent.jsx'
import { Card, CardBody, PageContainer } from '../components/ui'

const EditUserDetails = () => {
    const [userDetails, setUserDetails] = useState(initialUserData)
    const [newUserDetails, setNewUserDetails] = useState(initialUserData)
    const [newContactDetails, setNewContactDetails] = useState(initialContactInfoData)
    const [newEmergencyContactInfoDto, setNewEmergencyContactInfoDto] = useState(initialEmergencyContactInfoData)
    const [newJobProfileDto, setNewJobProfileDto] = useState(initialJobProfileData)
    const [loading, setLoading] = useState(true)
    const [file, setFile] = useState(null)
    const [isDialogVisible, setDialogVisible] = useState(false)

    const [searchParams] = useSearchParams()
    const userId = searchParams.get('id')

    const { updateHerobar } = useHerobar()

    const updateNewUserDetails = () => {
        const userDetails = newUserDetails
        userDetails.contactInfoDto = newContactDetails
        userDetails.jobProfileDto = newJobProfileDto
        userDetails.emergencyContactInfoDto = newEmergencyContactInfoDto
        setNewUserDetails(userDetails)
    }

    const saveUserDetails = async () => {
        try {
            const data = await UserService.updateUserDetailsById(userId, newUserDetails)
            toast.success(data?.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        updateNewUserDetails()
        saveUserDetails()
    }

    const handleReset = () => {
        setNewUserDetails(userDetails)
        setNewContactDetails(userDetails?.contactInfoDto)
        setNewEmergencyContactInfoDto(userDetails?.emergencyContactInfoDto)
        setNewJobProfileDto(userDetails?.jobProfileDto)
    }

    const handleGeneralInfoChange = (e) => {
        const { name, value } = e.target
        setNewUserDetails({ ...newUserDetails, [name]: value })
    }

    const handleContactInfoChange = (e) => {
        const { name, value } = e.target
        setNewContactDetails({ ...newContactDetails, [name]: value })
    }

    const handleJobProfileChange = (e) => {
        const { name, value } = e.target

        if (name == 'basicSalary' || name == 'compensation') {
            const doubleValue = parseFloat(value)
            if (!isNaN(doubleValue)) {
                setNewJobProfileDto({ ...newJobProfileDto, [name]: doubleValue })
            } else {
                setNewJobProfileDto({ ...newJobProfileDto, [name]: '' })
            }
        } else {
            setNewJobProfileDto({ ...newJobProfileDto, [name]: value })
        }
    }

    const handleEmergencyContactChange = (e) => {
        const { name, value } = e.target
        setNewEmergencyContactInfoDto({ ...newEmergencyContactInfoDto, [name]: value })
    }

    useEffect(() => {
        updateHerobar('Edit User Details')
        getUserDetails()

        return () => updateHerobar('', '', null)
    }, [])

    const getUserDetails = async () => {
        try {
            const userDetails = await userService.getUserDetailsById(userId)
            setLoading(false)
            setUserDetails(userDetails)
            setNewUserDetails(userDetails)
            setNewContactDetails(userDetails?.contactInfoDto)
            setNewEmergencyContactInfoDto(userDetails?.emergencyContactInfoDto)
            setNewJobProfileDto(userDetails?.jobProfileDto)
            console.log(userDetails)
        } catch (error) {
            console.log(error)
        }
    }

    const handleFileChange = (e) => {
        setFile(e.target.files[0])
    }

    const handleUploadProfilePicture = async (e) => {
        e.preventDefault()
        try {
            const base64Data = await convertToBase64(file)
            const dto = {
                fileName: file.name,
                data: base64Data,
            }

            await UserService.uploadProfilePicture(userId, dto)
            setDialogVisible(false)
            setLoading(true)
            getUserDetails()
        } catch (error) {
            console.log('Error occured: ' + error)
            alert('Error in uploading file')
        }
    }

    if (loading) {
        return <SpinnerComponent />
    }

    return (
        <PageContainer>
            <Card>
                <CardBody>
                    <ProfileHeaderComponent
                        userDetails={newUserDetails}
                        handleAction={() => setDialogVisible(true)}
                    />

                    <Dialog
                        header="Upload Picture"
                        visible={isDialogVisible}
                        onHide={() => setDialogVisible(false)}
                    >
                        <UploadPictureForm
                            onCancel={() => setDialogVisible(false)}
                            handleChange={handleFileChange}
                            handleSubmit={handleUploadProfilePicture}
                        />
                    </Dialog>
                </CardBody>
            </Card>

            <form onSubmit={handleSubmit} method="post" className="space-y-6">
                <Card>
                    <CardHeaderComponent title="Basic Information" leftIcon={<FaUser size={14} />} />
                    <CardBody>
                        <GeneralInfo
                            userDetails={newUserDetails}
                            handleChange={handleGeneralInfoChange}
                        />
                    </CardBody>
                </Card>

                <JobProfileComponent
                    jobProfileDto={newJobProfileDto}
                    handleChange={handleJobProfileChange}
                />

                <Card>
                    <CardHeaderComponent title="Contact Information" leftIcon={<FaHome size={14} />} />
                    <CardBody>
                        <ContactInfo
                            contactInfoDto={newContactDetails}
                            handleChange={handleContactInfoChange}
                        />
                    </CardBody>
                </Card>

                <Card>
                    <CardHeaderComponent
                        title="Emergency Contact"
                        leftIcon={<MdContactEmergency size={16} />}
                    />
                    <CardBody>
                        <EmergencyContactInfo
                            emergencyContactInfoDto={newEmergencyContactInfoDto}
                            handleChange={handleEmergencyContactChange}
                        />
                    </CardBody>
                </Card>

                <FormButtonComponent handleReset={handleReset} />
            </form>
        </PageContainer>
    )
}

export default EditUserDetails
